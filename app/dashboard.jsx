"use client";

import { useRef, useState } from "react";
import { records } from "./records.mjs";

export default function Dashboard() {
 const [term,setTerm] = useState("");
 const [category,setCategory] = useState("");
 const [selected,setSelected] = useState(records[0]);
 const [notice,setNotice] = useState("");
 const [animateSelection,setAnimateSelection] = useState(false);
 const inspector = useRef(null);
 const categories = [...new Set(records.map(row=>row[3]))].sort();
 const query = term.trim().toLowerCase().replaceAll("u+","");
 const matches = records.filter(([points,label,glyph,group]) =>
  (!category||category===group) && [points,label,glyph].some(text=>text.toLowerCase().includes(query))
 );
 const [points,label,glyph,group,version] = selected;
 const codepoints = points.split(" ").map(point=>"U+"+point).join(" ");
 const htmlReference = points.split(" ").map(point=>"&#x"+point+";").join("");
 async function copy(value,kind) {
  try{await navigator.clipboard.writeText(value);setNotice(kind+" copied.");}
  catch{setNotice(value);}
 }
 return <div className="workbench">
   <section ref={inspector} className="glyph-current panel" aria-label="Selected emoji" tabIndex={-1}>
      <span key={points} className={animateSelection ? "glyph-large glyph-change" : "glyph-large"} aria-hidden="true">{glyph}</span>
      <div><h2 aria-live="polite">{label}</h2><p className="result">{group}. Emoji version {version}.</p><p className="mono">{codepoints}</p>
      <div className="row" style={{marginTop:12}}><button className="primary" onClick={()=>copy(glyph,"Emoji")}>Copy emoji</button>
        <button onClick={()=>copy(codepoints,"Code points")}>Copy code points</button>
        <button onClick={()=>copy(htmlReference,"HTML reference")}>Copy HTML reference</button></div>
      <p className="result" role="status">{notice || "The glyph style depends on your device."}</p></div>
   </section>
   <section className="panel" aria-labelledby="shelf">
    <h2 id="shelf">Browse the shelf</h2>
    <div className="toolbar" style={{marginTop:16}}>
      <label className="grow">Name, emoji or code point<input type="search" placeholder="U+1F600 or grinning face" value={term} onChange={e=>setTerm(e.target.value)}/></label>
      <label>Category<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>
        {categories.map(name=><option key={name} value={name}>{name}</option>)}</select></label>
    </div>
    <p className="result">{matches.length} matches</p>
    <div className="grid glyph-grid">{matches.map(row=><button key={row[0]} className="card" aria-pressed={row[0]===points}
      onClick={()=>{
        setAnimateSelection(true);
        setSelected(row);
        setNotice("");
        if (window.matchMedia("(max-width: 959px)").matches) {
          requestAnimationFrame(() => inspector.current?.focus());
        }
      }}><span aria-hidden="true">{row[2]}</span><small>{row[1]}</small></button>)}</div>
   </section>
 </div>;
}
