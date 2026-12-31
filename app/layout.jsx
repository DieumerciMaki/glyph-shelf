import "./style.css";
export const metadata = {
 title: "Glyph Shelf · Unicode emoji browser",
 description: "Search Unicode emoji by name, category or code point. Inspect the exact sequence and copy the character you meant to use.",
 alternates: { canonical: "https://dieumercimaki.github.io/glyph-shelf/" },
};
export const viewport = { themeColor: "#edf6fa" };
export default function Layout({ children }) {
 return <html lang="en"><body>{children}</body></html>;
}
