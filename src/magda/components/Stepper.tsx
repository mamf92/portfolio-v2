import { Check, Plane } from 'lucide-react';
import { STEPS, stepIndex, type Step } from '../state';
import { useUi } from '../ui';

interface Props {
  view: Step;
  reached: Step;
  onView: (step: Step) => void;
}

/** Progress as stops on a flight route. The plane is where you are now. */
export default function Stepper({ view, reached, onView }: Props) {
  const t = useUi();
  const steps = STEPS.filter((s) => s !== 'welcome');
  return (
    <nav aria-label={t.stepsLabel}>
      <ol className="m30-stops flex justify-between">
        {steps.map((step, i) => {
          const unlocked = stepIndex(step) <= stepIndex(reached);
          const current = step === view;
          const done = stepIndex(step) < stepIndex(reached);
          return (
            <li key={step}>
              <button
                type="button"
                disabled={!unlocked}
                onClick={() => onView(step)}
                aria-current={current ? 'step' : undefined}
                aria-label={`${i + 1}. ${t.steps[step]}${done ? t.stepDone : ''}`}
                className="m30-stop"
              >
                <span
                  className="m30-stop-dot"
                  data-state={
                    current ? 'current' : unlocked ? 'open' : 'locked'
                  }
                >
                  {current ? (
                    <Plane className="size-5 rotate-45" />
                  ) : (
                    done && <Check className="size-4" strokeWidth={3.5} />
                  )}
                </span>
                <span className="hidden text-sm font-bold sm:block">
                  {t.steps[step]}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
