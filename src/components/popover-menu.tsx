"use client";

import { useCallback, useId, useRef, useState, type ReactNode } from "react";
import { IconButton } from "@/components/icon-button";
import { usePopover } from "@/components/use-popover";

type PopoverMenuProps = {
  /** ボタンの読み上げの名前 */
  label: string;
  /** ボタンの中身 */
  trigger: ReactNode;
  triggerClassName?: string;
  /** 枠の見出し。選択肢のまとまりの読み上げの名前にもなる */
  heading: string;
  /** 開くときに呼ぶ。枠は押したあとにしか開かないので、今選んでいるものはここで読む */
  onOpen: () => void;
  /** 全体の出し分け */
  className?: string;
  /** 枠の幅 */
  panelClassName: string;
  /** 選択肢の並べ方 */
  choicesClassName: string;
  /** 選択肢（role="radio" のボタン） */
  children: ReactNode;
};

/**
 * 上の帯のボタンと、1つを選ぶ小さな枠（「Aa」とテーマ）。
 * 枠は選んでも閉じない（選び比べられるように）。外を押す・Esc・もう一度ボタンで閉じる
 */
export function PopoverMenu({
  label,
  trigger,
  triggerClassName,
  heading,
  onOpen,
  className = "",
  panelClassName,
  choicesClassName,
  children,
}: PopoverMenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const headingId = useId();

  const close = useCallback(() => setOpen(false), []);
  usePopover(open, close, root, button);

  const toggle = () => {
    if (!open) onOpen();
    setOpen(!open);
  };

  return (
    <div
      ref={root}
      className={`
        relative
        ${className}
      `}
    >
      <IconButton
        ref={button}
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className={triggerClassName}
      >
        {trigger}
      </IconButton>
      {open ? (
        <div
          id={panelId}
          className={`
            absolute top-full right-0 z-20 mt-2 rounded-lg border border-border
            bg-bg p-3 shadow-popover
            ${panelClassName}
          `}
        >
          <p id={headingId} className="mb-2 text-xs font-bold text-muted">
            {heading}
          </p>
          <div role="radiogroup" aria-labelledby={headingId} className={choicesClassName}>
            {children}
          </div>
        </div>
      ) : null}
    </div>
  );
}
