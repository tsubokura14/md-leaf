import type { ComponentProps } from "react";

type IconButtonProps = ComponentProps<"button"> & { "aria-label": string };

/** アイコンのボタン（上の帯と、ノートの一覧の ×）。muted の色で、押すと surface の地（docs/ui.md の「部品の使い分け」） */
export function IconButton({ className = "", ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={`
        flex size-10 items-center justify-center rounded-md text-muted
        transition-colors
        hover:bg-surface
        ${className}
      `}
    />
  );
}
