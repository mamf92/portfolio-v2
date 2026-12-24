import { useUi } from '../ui';

interface Props {
  onToggle: () => void;
}

export default function LangButton({ onToggle }: Props) {
  const t = useUi();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={t.langSwitchLabel}
      className="m30-mono min-h-11 min-w-11 rounded-full px-2 py-2 text-xs font-bold ring-1 ring-current"
    >
      {t.langSwitch}
    </button>
  );
}
