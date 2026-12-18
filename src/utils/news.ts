import { withBase } from "./url";

// ニュース一覧を、指定したタグで絞り込んだ状態で開くためのリンク。
// 絞り込みは一覧のページ(src/pages/news/index.astro)のスクリプトが ?tag= を読んで行う。
export function newsTagHref(tag: string): string {
  return `${withBase("/news/")}?tag=${encodeURIComponent(tag)}`;
}
