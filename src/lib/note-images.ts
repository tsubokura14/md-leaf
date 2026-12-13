import { FILE_PREFIX, fileHref } from "./note-files";
import { resolveRelativePath } from "./relative-path";

export type ResolvedImage = {
  /** 画像のパス（コンテンツフォルダから）。コンテンツフォルダの外を指すときは undefined */
  path: string | undefined;
  /** 書き換えたあとの src */
  src: string;
};

/**
 * ノートの中の画像の src（hast にしたあとの、符号化された形）から、画像のファイルを決める。
 * 相対パスでなければ（http(s)://・スキーム付き・/ で始まる）undefined で、src は変えない。
 * 外を指すときの符号化の仕方は、ノートへのリンク（note-links.ts の resolveNoteLink）とそろえる
 */
export function resolveImageSrc(src: string, fromPath: string): ResolvedImage | undefined {
  const target = resolveRelativePath(src, fromPath);
  if (!target) return undefined;
  const { path, outside } = target;
  if (outside) {
    return { path: undefined, src: `${FILE_PREFIX}${encodeURIComponent(path)}` };
  }
  return { path, src: fileHref(path) };
}
