import Dashboard from "./dashboard";
export default function Home() {
 return <>
  <a className="skip" href="#workspace">Skip to tool</a>
  <header className="shell masthead"><strong>Glyph Shelf</strong><span>Unicode emoji browser</span></header>
  <main className="shell" id="workspace">
   <section className="intro"><h1>Emoji and code points</h1><p>Find a Unicode emoji and copy the character, code points or HTML reference.</p></section>
   <Dashboard />
  </main>
  <footer className="shell"><span>Glyph Shelf</span><a href="https://www.unicode.org/Public/emoji/latest/emoji-test.txt">Unicode Emoji 18.0</a></footer>
 </>;
}
