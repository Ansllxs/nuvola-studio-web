import { readFileSync } from "node:fs";
import { join } from "node:path";
import Loader from "./loader";

export default function BrandLoader() {
  const svg = readFileSync(join(process.cwd(), "public/media/principal-mono-positivo.svg"), "utf8");
  const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1];
  const lines = [...svg.matchAll(/<path\b[^>]*transform="([^"]+)"[^>]*\bd="([^"]+)"/g)]
    .map(([, transform, path]) => ({ transform, path }));
  return viewBox && lines.length > 0 ? <Loader viewBox={viewBox} lines={lines} /> : null;
}
