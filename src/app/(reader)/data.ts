"use cache";

import { cacheLife } from "next/cache";
import { listNotePaths, readHome, readNote, readNoteTree } from "@/lib/notes";

// ノートはビルドのときに読み、次のデプロイまで変わらないので、期限をいちばん長い "max" にする。
// 指定しないと既定の15分で切れ、切れるたびに本番のサーバーで全部のノートを変換し直す。
// 実行のたびにノートを読む作りに変えたら、期限を見直す
export async function getNoteTree() {
  cacheLife("max");
  return readNoteTree();
}

export async function getNotePaths() {
  cacheLife("max");
  return listNotePaths();
}

export async function getNote(segments: string[]) {
  cacheLife("max");
  return readNote(segments);
}

export async function getHome() {
  cacheLife("max");
  return readHome();
}
