export function clampPage(page: number, total: number): number {
  if (total < 1) {
    return 1;
  }

  if (!Number.isInteger(page)) {
    return 1;
  }

  if (page < 1) {
    return 1;
  }

  if (page > total) {
    return total;
  }

  return page;
}
