import { useCallback, useEffect, useState } from 'react';
import payload from './mission.enc.json';
import { decryptJson } from './crypto';
import Mission from './Mission';
import { forgetPassphrase, loadPassphrase, savePassphrase } from './state';
import type { EncryptedPayload, MissionContent } from './types';
import './magda.css';

type Status = 'locked' | 'checking' | 'open';

/** Reads a passphrase from #k=... (the QR invitation) and clears it. */
function takeHashPassphrase(): string | null {
  const match = window.location.hash.match(/k=([^&]+)/);
  if (!match) return null;
  window.history.replaceState(
    window.history.state,
    '',
    window.location.pathname + window.location.search
  );
  return decodeURIComponent(match[1]);
}

/**
 * The birthday mission page. Everything personal is encrypted; this shell
 * asks for the check-in code, decrypts it in the browser and starts the game.
 */
async function attempt(passphrase: string): Promise<MissionContent | null> {
  try {
    return await decryptJson<MissionContent>(
      payload as EncryptedPayload,
      passphrase
    );
  } catch {
    return null;
  }
}

export default function MagdaPage() {
  const [initial] = useState(() => {
    const fromHash = takeHashPassphrase();
    return { fromHash, passphrase: fromHash ?? loadPassphrase() };
  });
  const [content, setContent] = useState<MissionContent | null>(null);
  const [status, setStatus] = useState<Status>(
    initial.passphrase ? 'checking' : 'locked'
  );
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const finish = useCallback(
    (passphrase: string, data: MissionContent | null) => {
      if (data) {
        savePassphrase(passphrase);
        setContent(data);
        setStatus('open');
        setError(false);
      } else {
        setStatus('locked');
        setError(true);
      }
      return Boolean(data);
    },
    []
  );

  // Page title and robots stay generic so nothing spoils the surprise.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Misja 30';
    const robots = document.querySelector('meta[name="robots"]');
    const previousRobots = robots?.getAttribute('content');
    robots?.setAttribute('content', 'noindex, nofollow');
    return () => {
      document.title = previousTitle;
      if (previousRobots) robots?.setAttribute('content', previousRobots);
    };
  }, []);

  useEffect(() => {
    const { passphrase, fromHash } = initial;
    if (!passphrase) return;
    void attempt(passphrase).then((data) => {
      if (data) finish(passphrase, data);
      else {
        // A stale saved code is dropped quietly; a wrong QR code shows why.
        if (!fromHash) forgetPassphrase();
        setStatus('locked');
        setError(Boolean(fromHash));
      }
    });
  }, [initial, finish]);

  if (status === 'open' && content) {
    return (
      <Mission
        content={content}
        onLock={() => {
          forgetPassphrase();
          setContent(null);
          setCode('');
          setStatus('locked');
        }}
      />
    );
  }

  return (
    <div className="m30 m30-dark flex items-center justify-center px-5">
      <main className="w-full max-w-sm py-16 text-center">
        <p className="m30-kicker text-(--m-gold)">✈ Odprawa</p>
        <h1 className="mt-3 text-5xl font-black text-(--m-cream)">Misja 30</h1>
        <form
          className="mt-10 space-y-3 text-left"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!code.trim()) return;
            setStatus('checking');
            finish(code, await attempt(code));
          }}
        >
          <label
            htmlFor="m30-code"
            className="block text-sm font-semibold text-(--m-cream)"
          >
            Kod odprawy
          </label>
          <input
            id="m30-code"
            className="m30-input m30-mono"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError(false);
            }}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={error || undefined}
            aria-describedby="m30-code-status"
          />
          <button
            type="submit"
            className="m30-btn w-full"
            disabled={status === 'checking'}
          >
            {status === 'checking' ? 'Sprawdzam bilet…' : 'Rozpocznij odprawę'}
          </button>
          <p
            id="m30-code-status"
            role="status"
            className="min-h-5 text-center text-sm font-semibold text-(--m-coral)"
          >
            {error ? 'Ten kod nie pasuje. Spróbuj jeszcze raz.' : ''}
          </p>
        </form>
        <p className="mt-8 text-xs text-(--m-cream)/55">
          Kod znajdziesz na swoim zaproszeniu.
        </p>
      </main>
    </div>
  );
}
