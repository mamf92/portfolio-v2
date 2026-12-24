import { STEPS, stepIndex, type Step } from '../state';

const LABELS: Record<Step, string> = {
  welcome: 'Start',
  verification: 'Tożsamość',
  luggage: 'Bagaż',
  departures: 'Odloty',
  choice: 'Wybór',
  reveal: 'Bilet',
};

interface Props {
  view: Step;
  reached: Step;
  onView: (step: Step) => void;
}

export default function Stepper({ view, reached, onView }: Props) {
  const steps = STEPS.filter((s) => s !== 'welcome');
  return (
    <nav aria-label="Etapy odprawy">
      <ol className="flex items-center gap-1">
        {steps.map((step, i) => {
          const unlocked = stepIndex(step) <= stepIndex(reached);
          const current = step === view;
          const done = stepIndex(step) < stepIndex(reached);
          return (
            <li key={step} className="flex min-w-0 flex-1 items-center gap-1">
              <button
                type="button"
                disabled={!unlocked}
                onClick={() => onView(step)}
                aria-current={current ? 'step' : undefined}
                aria-label={`${i + 1}. ${LABELS[step]}${done ? ', ukończone' : ''}`}
                className={`flex h-9 w-full min-w-0 items-center justify-center rounded-full px-1 text-[0.7rem] font-bold tracking-wide uppercase transition ${
                  current
                    ? 'bg-(--m-coral) text-white'
                    : done
                      ? 'bg-(--m-navy) text-(--m-cream)'
                      : unlocked
                        ? 'bg-white text-(--m-navy) ring-1 ring-(--m-line)'
                        : 'bg-transparent text-(--m-navy)/40 ring-1 ring-(--m-line)'
                }`}
              >
                <span className="truncate">
                  <span className="sm:hidden">{done ? '✓' : i + 1}</span>
                  <span className="hidden sm:inline">
                    {done ? '✓ ' : ''}
                    {LABELS[step]}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
