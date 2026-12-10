/** Reads a single-valued query param: `?deck=a&deck=b` keeps the first one. */
export const firstValue = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

/** Page number from the URL: anything but a whole number ≥ 1 means the first page. */
export const parsePage = (value: string | undefined) => {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
};

/** Page to show out of a list: past the last page means the last one, never an empty page. */
export const paginate = (requestedPage: number, total: number, pageSize: number) => {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requestedPage, pageCount);
  return { page, pageCount, skip: (page - 1) * pageSize };
};
