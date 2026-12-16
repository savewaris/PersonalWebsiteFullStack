/** Resolves to `fallback` when a query rejects (e.g. DB unreachable) so Server Components render instead of 500ing. */
export function safeQuery<T>(query: PromiseLike<T>, fallback: T): Promise<T> {
  return Promise.resolve(query).catch((error: unknown) => {
    console.error('[ADMIN_DATA_ERROR]:', error);
    return fallback;
  });
}
