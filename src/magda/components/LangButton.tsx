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
      className="m30-mono rounded-md px-2.5 py-2 text-xs font-bold ring-1 ring-current"
    >
      {t.langSwitch}
    </button>
  );
}
