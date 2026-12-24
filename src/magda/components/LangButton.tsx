import { useUi } from '../ui';

interface Props {
  onToggle: () => void;
  dark: boolean;
}

export default function LangButton({ onToggle, dark }: Props) {
  const t = useUi();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={t.langSwitchLabel}
      className={`m30-mono rounded-full px-2.5 py-1.5 text-xs font-bold ring-1 ${
        dark
          ? 'text-(--m-cream) ring-white/40'
          : 'text-(--m-navy) ring-(--m-navy)/30'
      }`}
    >
      {t.langSwitch}
    </button>
  );
}
