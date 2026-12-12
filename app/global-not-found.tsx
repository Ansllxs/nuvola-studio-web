import type { Metadata } from "next";
import MissingPage from "./missing-page";
import "./styles.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  icons: { icon: "/media/favicon.svg" },
};

// The static host serves this same document for unknown URLs in both languages.
export default function GlobalNotFound() {
  return (
    <html lang="es-CR">
      <body>
        <MissingPage />
      </body>
    </html>
  );
}
