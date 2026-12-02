import * as Lucide from "lucide-react";
import { Button } from "#/components/ui/button";
import { cn } from "#/components/ui/cn";
import { useToggleSave } from "#/hooks/use-toggle-save";
import type { SavedKind } from "#/types/profile";

export function SaveIconButton({
  itemId,
  kind,
  className,
}: {
  readonly itemId: string;
  readonly kind: SavedKind;
  readonly className?: string | undefined;
}) {
  const { isSaved, isPending, toggleSave } = useToggleSave(itemId, kind);

  return (
    <button
      type="button"
      disabled={isPending}
      aria-label={isSaved ? "Remove from saved" : "Save item"}
      aria-pressed={isSaved}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleSave();
      }}
      className={cn(
        "inline-flex size-8 cursor-pointer items-center justify-center border border-brand-base/25 bg-brand-surface-light/95 text-brand-text-muted transition-colors hover:border-brand-base/50 hover:text-brand-text disabled:opacity-50",
        isSaved && "border-brand-primary/40 text-brand-primary",
        className,
      )}
    >
      <Lucide.Bookmark
        className={cn("size-3.5", isSaved && "fill-brand-primary")}
      />
    </button>
  );
}

export function SaveActionButton({
  itemId,
  kind,
  size = "sm",
}: {
  readonly itemId: string;
  readonly kind: SavedKind;
  readonly size?: "sm" | "md" | undefined;
}) {
  const { isSaved, isPending, toggleSave } = useToggleSave(itemId, kind);

  return (
    <Button
      variant="secondary"
      size={size}
      disabled={isPending}
      aria-pressed={isSaved}
      onClick={toggleSave}
      className={cn(isSaved && "border-brand-primary/40 text-brand-primary")}
    >
      <Lucide.Bookmark
        className={cn(
          "size-3.5",
          isSaved && "fill-brand-primary text-brand-primary",
        )}
      />
      <span>{isSaved ? "Saved" : "Save"}</span>
    </Button>
  );
}
