export default function resolveImageSource(image) {
  if (typeof image === "string") return image;
  if (image && typeof image.src === "string") return image.src;
  return "";
}
