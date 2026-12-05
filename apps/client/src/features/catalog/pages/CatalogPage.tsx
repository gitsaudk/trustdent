import { HomePage } from "./HomePage";

type CatalogMode = "catalog" | "instruments" | "typodonts";

export function CatalogPage({ mode = "catalog" }: { mode?: CatalogMode }) {
  return <HomePage mode={mode} />;
}
