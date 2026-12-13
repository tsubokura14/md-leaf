"use client";

import { useState } from "react";
import { PopoverMenu } from "@/components/popover-menu";
import { currentReadingSize, READING_SIZES, setReadingSize } from "@/components/reading-size";

// 上の帯の「Aa」と、本文の文字の大きさを選ぶ枠。
// - 「Aa」は、本文があるとき（ページに隠されていない .reading があるとき）だけ、CSS の reading の変形（src/app/globals.css）で出す。
//   上の帯はレイアウトにあってどのページを出しているかを知らないため。CSS なら、サーバーで作る HTML のままで正しく出し分けられ、
//   React がつながる前後で出たり消えたりしない
// - 前提（崩れたら見直す）：本文は .reading の中に出し（src/components/note-body.tsx）、本文がない画面
//   （見つからない・読み込み中・読み込めなかった・index.md がないホーム・ノートが1つもないホーム）では .reading を使わない
// - 枠の見た目と開閉は src/components/popover-menu.tsx
// - 大きさを変えても、スクロールの位置には手を付けない（仕様で「読んでいた位置を保たない」と決めた）

/** 上の帯の「Aa」と、本文の文字の大きさの枠 */
export function FontSizeMenu() {
  const [size, setSize] = useState<number | null>(null);

  const choose = (value: number) => {
    setReadingSize(value);
    setSize(value);
  };

  return (
    <PopoverMenu
      label="文字の大きさ"
      trigger="Aa"
      triggerClassName="font-ui text-lg font-bold"
      heading="本文の文字の大きさ"
      onOpen={() => setSize(currentReadingSize())}
      className="
        hidden
        reading:block
      "
      panelClassName="w-64"
      choicesClassName="flex gap-1 rounded-md bg-surface p-1"
    >
      {READING_SIZES.map((value) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={size === value}
          onClick={() => choose(value)}
          className={`
            flex-1 rounded-sm py-2 text-center font-mono text-sm
            ${size === value ? "bg-bg font-bold text-accent" : "text-muted"}
          `}
        >
          {value}px
        </button>
      ))}
    </PopoverMenu>
  );
}
