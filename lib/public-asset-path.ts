export function publicAssetPath(path: string) {
  return path.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path : path
}
