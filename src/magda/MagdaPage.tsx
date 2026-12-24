import { ArrowRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import payload from './mission.enc.json';
import { decryptJson } from './crypto';
import Mission from './Mission';
import LangButton from './components/LangButton';
import {
  forgetPassphrase,
  loadLang,
  loadPassphrase,
  saveLang,
  savePassphrase,
} from './state';
import { UI, UiContext, type Lang } from './ui';
import type { EncryptedPayload, MissionBundle } from './types';
import { useGround } from './useGround';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/dm-sans';
import '@fontsource/ibm-plex-mono/600.css';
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
async function attempt(passphrase: string): Promise<MissionBundle | null> {
  try {
    return await decryptJson<MissionBundle>(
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
  const [bundle, setBundle] = useState<MissionBundle | null>(null);
  const [status, setStatus] = useState<Status>(
    initial.passphrase ? 'checking' : 'locked'
  );
  // Opening from the QR code or a saved code: no form to flash past.
  const [opening, setOpening] = useState(Boolean(initial.passphrase));
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const [lang, setLang] = useState<Lang>(loadLang);
  const t = UI[lang];
  const toggleLang = () => {
    const next = lang === 'pl' ? 'en' : 'pl';
    saveLang(next);
    setLang(next);
  };

  const finish = useCallback(
    (passphrase: string, data: MissionBundle | null) => {
      if (data) {
        savePassphrase(passphrase);
        setBundle(data);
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

  // Once open, the game paints its own ground for each step.
  useGround(status === 'open' ? null : 'lock');

  // Page title and robots stay generic so nothing spoils the surprise.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Misja 29 + 1';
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
      setOpening(false);
      if (data) finish(passphrase, data);
      else {
        // A stale saved code is dropped quietly; a wrong QR code shows why.
        if (!fromHash) forgetPassphrase();
        setStatus('locked');
        setError(Boolean(fromHash));
      }
    });
  }, [initial, finish]);

  if (status === 'open' && bundle) {
    return (
      <UiContext value={t}>
        <div lang={lang}>
          <Mission
            content={{ ...bundle[lang], photo: bundle.photo }}
            onToggleLang={toggleLang}
            onLock={() => {
              forgetPassphrase();
              setBundle(null);
              setCode('');
              setStatus('locked');
            }}
          />
        </div>
      </UiContext>
    );
  }

  return (
    <UiContext value={t}>
      <div lang={lang} className="m30 m30-lock">
        <div className="absolute top-5 right-5 z-10">
          <LangButton onToggle={toggleLang} />
        </div>
        <main className="m30-checkin">
          <p className="m30-kicker font-bold text-(--m-gold)">{t.checkIn}</p>
          <h1 className="mt-2 text-(--m-white)">{t.mission}</h1>
          {opening ? (
            <p role="status" className="mt-10 text-(--m-white)">
              {t.codeChecking}
            </p>
          ) : (
            <>
              <form
                className="mt-6 space-y-3 text-left"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!code.trim()) return;
                  setStatus('checking');
                  finish(code, await attempt(code));
                }}
              >
                <label
                  htmlFor="m30-code"
                  className="block text-sm font-semibold text-(--m-white)"
                >
                  {t.codeLabel}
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
                  {status === 'checking' ? t.codeChecking : t.codeSubmit}{' '}
                  <ArrowRight size={19} aria-hidden="true" />
                </button>
                <p
                  id="m30-code-status"
                  role="status"
                  className="min-h-5 text-center text-sm font-semibold text-(--m-gold)"
                >
                  {error ? t.codeWrong : ''}
                </p>
              </form>
              <p className="text-sm text-(--m-white)/85">{t.codeHelp}</p>
            </>
          )}
        </main>
      </div>
    </UiContext>
  );
}
