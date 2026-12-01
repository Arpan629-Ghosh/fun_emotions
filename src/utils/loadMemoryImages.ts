
const imageModules = import.meta.glob<string>(
  "../assets/images/memories/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

export function loadMemoryImages(): string[] {
  return Object.entries(imageModules)
    .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
    .map(([, imageUrl]) => imageUrl);
}
