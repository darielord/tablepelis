import { clampPage } from "./clampPage";

export function readPage(search: string): number {
  const res = new URLSearchParams(search);
  const value = res.get("page");

  if (value === null) {
    return 1;
  }

  const normal = clampPage(Number(value), 500);

  return normal;
}
