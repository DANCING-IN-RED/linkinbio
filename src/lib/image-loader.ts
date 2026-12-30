/**
 * Image loader for the static build: files in /public are served as they are.
 * (`w` keeps Next's dev check happy; static hosts ignore it.)
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `${src}?w=${width}`;
}
