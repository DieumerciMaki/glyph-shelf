import Dashboard from "./dashboard";
export default function Home() {
 return <>
  <a className="skip" href="#workspace">Skip to tool</a>
  <header className="shell masthead"><strong>Glyph Shelf</strong><span>Unicode emoji browser</span></header>
  <main className="shell" id="workspace">
   <section className="intro"><h1>Find the right glyph.</h1><p>Search Unicode emoji by name, category or code point. Inspect the exact sequence and copy the character you meant to use.</p></section>
   <Dashboard />
  </main>
  <footer className="shell"><span>Glyph Shelf</span><a href="https://www.unicode.org/Public/emoji/latest/emoji-test.txt">Unicode Emoji 18.0 ↗</a></footer>
 </>;
}
