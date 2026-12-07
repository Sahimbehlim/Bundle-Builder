const IMAGE_ROOT = "/src/assets/images/";

const images = import.meta.glob<string>(
  "/src/assets/images/**/*.{png,jpg,jpeg,webp,svg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

/**
 * Resolves an image path from products.json (relative to src/assets/images)
 * to a bundled URL. Keeping paths in JSON lets the data stay free of imports.
 */
export function getImage(path: string | undefined): string | undefined {
  if (!path) return undefined;
  const url = images[`${IMAGE_ROOT}${path}`];
  if (!url && import.meta.env.DEV) {
    console.warn(`[assets] Missing image: src/assets/images/${path}`);
  }
  return url;
}
