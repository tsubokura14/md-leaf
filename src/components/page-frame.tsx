import type { ComponentProps } from "react";

/** 本文の位置の余白。本文と、その代わりに出すもの（スケルトン・エラーの帯・ノートの一覧）で、出る位置をそろえる */
export function PageFrame(props: Omit<ComponentProps<"div">, "className">) {
  return (
    <div
      {...props}
      className="
        px-4 pt-6 pb-12
        lg:px-10 lg:pt-10
      "
    />
  );
}
