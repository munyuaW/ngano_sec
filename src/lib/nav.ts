interface LocationLike {
  pathname: string;
  hash: string;
}

/**
 * React Router's NavLink ignores the URL hash, so in-page section links
 * like "/#about" would all appear active on the home page. This compares
 * pathname and hash explicitly.
 */
export function isNavTargetActive(to: string, location: LocationLike) {
  const [path, hash = ""] = to.split("#");
  const targetPath = path || "/";

  if (hash) {
    return location.pathname === targetPath && location.hash === `#${hash}`;
  }
  if (targetPath === "/") {
    return location.pathname === "/" && location.hash === "";
  }
  return location.pathname === targetPath || location.pathname.startsWith(`${targetPath}/`);
}

export function assetUrl(path: string) {
  return encodeURI(path);
}
