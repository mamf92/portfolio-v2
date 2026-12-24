import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import LangButton from './components/LangButton';
import Choice from './components/Choice';
import Departures from './components/Departures';
import Luggage from './components/Luggage';
import Reveal from './components/Reveal';
import Stepper from './components/Stepper';
import Verification from './components/Verification';
import Welcome from './components/Welcome';
import {
  createReducer,
  loadState,
  saveState,
  STEPS,
  stepIndex,
  type Step,
} from './state';
import type { MissionContent } from './types';
import { useUi } from './ui';

interface Props {
  content: MissionContent;
  onLock: () => void;
  onToggleLang: () => void;
}

export default function Mission({ content, onLock, onToggleLang }: Props) {
  const t = useUi();
  const reducer = useMemo(
    () =>
      createReducer({
        questions: content.verification.questions.map((q) => q.id),
        words: [...content.luggage.words, ...content.luggage.codeWords].map(
          (w) => w.word
        ),
        codes: content.destinations.map((d) => d.code),
      }),
    [content]
  );
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  const [confirmReset, setConfirmReset] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const firstView = useRef(true);

  useEffect(() => saveState(state), [state]);

  // Each step gets a history entry, so the phone's back gesture moves
  // between steps instead of leaving the game.
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const step = (e.state as { m30?: Step } | null)?.m30;
      if (step && STEPS.includes(step)) dispatch({ type: 'view', step });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const current = (window.history.state as { m30?: Step } | null)?.m30;
    if (firstView.current) {
      window.history.replaceState(
        { ...window.history.state, m30: state.view },
        ''
      );
      firstView.current = false;
      return;
    }
    if (current !== state.view) {
      window.history.pushState({ m30: state.view }, '');
    }
    window.scrollTo({ top: 0 });
    mainRef.current?.focus({ preventScroll: true });
  }, [state.view]);

  const go = (step: Step) => dispatch({ type: 'view', step });
  const next = () => go(STEPS[stepIndex(state.view) + 1]);
  const dark = state.view === 'welcome' || state.view === 'reveal';
  const dest = content.destinations.find((d) => d.code === state.chosen);

  return (
    <div className={`m30 ${dark ? 'm30-dark' : 'm30-route'}`}>
      <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-4 pt-4 pb-10 sm:px-6">
        <div className="m30-no-print flex items-center justify-between gap-3 pb-4">
          <button
            type="button"
            onClick={() => go('welcome')}
            className={`m30-mono text-xs font-bold ${dark ? 'text-(--m-gold)' : 'text-(--m-navy)'}`}
          >
            {content.flightNo} · {content.passenger}
          </button>
          {confirmReset ? (
            <span className="flex items-center gap-2 text-xs">
              <span className={dark ? 'text-(--m-cream)' : ''}>
                {t.restartConfirm}
              </span>
              <button
                type="button"
                className="rounded-full bg-(--m-coral) px-3 py-1.5 font-bold text-white"
                onClick={() => {
                  dispatch({ type: 'reset' });
                  setConfirmReset(false);
                }}
              >
                {t.yes}
              </button>
              <button
                type="button"
                className={`rounded-full px-3 py-1.5 font-bold ring-1 ${dark ? 'text-(--m-cream) ring-white/40' : 'ring-(--m-line)'}`}
                onClick={() => setConfirmReset(false)}
              >
                {t.no}
              </button>
            </span>
          ) : (
            <span className="flex items-center gap-3 text-xs">
              <LangButton onToggle={onToggleLang} dark={dark} />
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className={`underline underline-offset-4 ${dark ? 'text-(--m-cream)/70' : 'text-(--m-navy)/60'}`}
              >
                {t.restart}
              </button>
              <button
                type="button"
                onClick={onLock}
                className={`underline underline-offset-4 ${dark ? 'text-(--m-cream)/70' : 'text-(--m-navy)/60'}`}
              >
                {t.lock}
              </button>
            </span>
          )}
        </div>

        {state.view !== 'welcome' && state.view !== 'reveal' && (
          <div className="m30-no-print pb-6">
            <Stepper view={state.view} reached={state.reached} onView={go} />
          </div>
        )}

        <main ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
          {state.view === 'welcome' && (
            <Welcome
              content={content}
              started={stepIndex(state.reached) > 0}
              onStart={() =>
                state.reached === 'welcome'
                  ? dispatch({ type: 'start' })
                  : go(state.reached)
              }
            />
          )}
          {state.view === 'verification' && (
            <Verification
              content={content}
              solved={state.solvedQuestions}
              hints={state.hints}
              onSolve={(id) => dispatch({ type: 'solveQuestion', id })}
              onHint={(id) => dispatch({ type: 'useHint', id })}
              onNext={next}
            />
          )}
          {state.view === 'luggage' && (
            <Luggage
              content={content}
              found={state.foundWords}
              hintsUsed={state.hints.luggage ?? 0}
              onFind={(word) => dispatch({ type: 'findWord', word })}
              onHint={() => dispatch({ type: 'useHint', id: 'luggage' })}
              onNext={next}
            />
          )}
          {state.view === 'departures' && (
            <Departures
              content={content}
              progress={state.departures}
              hints={state.hints}
              onCity={(code) => dispatch({ type: 'solveCity', code })}
              onMonth={(code) => dispatch({ type: 'solveMonth', code })}
              onHint={(id) => dispatch({ type: 'useHint', id })}
              onNext={next}
            />
          )}
          {state.view === 'choice' && (
            <Choice
              content={content}
              chosen={state.chosen}
              onChoose={(code) => dispatch({ type: 'choose', code })}
            />
          )}
          {state.view === 'reveal' && dest && (
            <Reveal
              content={content}
              dest={dest}
              onChangeMind={() => go('choice')}
            />
          )}
        </main>
      </div>
    </div>
  );
}
