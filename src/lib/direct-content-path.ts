export function isDirectContentPath(pathname: string | null): boolean {
  return pathname === '/blog' ||
    pathname?.startsWith('/blog/') === true ||
    /^\/(privacy|terms)\/?$/.test(pathname ?? '');
}
