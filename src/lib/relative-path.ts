import { posix } from "node:path";
import { decodeSegment } from "./note-url";

const schemePattern = /^[a-z][a-z\d+.-]*:/i;

export type RelativePath = {
  /** 書かれたままの相対パスの、符号化を戻したもの（`#` と `?` のあとは除く） */
  decoded: string;
  /** コンテンツフォルダからのパス。外を指すときは `../` で始まる */
  path: string;
  /** コンテンツフォルダの外を指すか */
  outside: boolean;
};

/**
 * ノートの中のリンク・画像の行き先（hast にしたあとの、符号化された形）を、コンテンツフォルダからのパスにする。
 * 相対パスでなければ（http(s):// などのスキーム付き・/ や # で始まる）undefined
 */
export function resolveRelativePath(url: string, fromPath: string): RelativePath | undefined {
  if (schemePattern.test(url) || url.startsWith("/") || url.startsWith("#")) return undefined;
  const rawPath = url.split(/[#?]/, 1)[0] ?? "";
  const decoded = rawPath.split("/").map(decodeSegment).join("/");
  const path = posix.join(posix.dirname(fromPath), decoded);
  return { decoded, path, outside: path.startsWith("../") };
}
