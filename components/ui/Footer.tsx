import IconButton from "@/components/shared/IconButton";

type Props = {
  journeyActive: boolean;
  exploded: boolean;
  stage: number;
  onStart: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onToggleExploded: () => void;
  onExit: () => void;
};

export default function Footer({
  journeyActive,
  exploded,
  stage,
  onStart,
  onNext,
  onPrevious,
  onToggleExploded,
  onExit,
}: Props) {
  return (
    <footer className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-2 px-3 py-4 md:px-8">

      {journeyActive ? (
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <IconButton
            icon="←"
            label="قبلی"
            disabled={stage === 0}
            onClick={onPrevious}
          />

          {stage < 3 ? (
            <IconButton
              icon="🚀"
              label="مرحله بعد"
              variant="primary"
              onClick={onNext}
            />
          ) : (
            <IconButton
              icon="✓"
              label="پایان سفر"
              variant="primary"
              onClick={onExit}
            />
          )}

          <IconButton icon="✕" label="خروج" variant="danger" onClick={onExit} />
        </div>
      ) : (
        <div className="ml-auto flex flex-wrap gap-2">
          <IconButton
            icon="◉"
            label={exploded ? "بازگرداندن لایه‌ها" : "تفکیک لایه‌ها"}
            onClick={onToggleExploded}
          />

          <IconButton
            icon="🚀"
            label="شروع سفر"
            variant="primary"
            onClick={onStart}
          />
        </div>
      )}
    </footer>
  );
}
