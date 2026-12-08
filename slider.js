// Shared by the Regions page (variety.html), the select tests (wset2-select-test.html) and Chapter Review (wset2-book-text-question-bank.html, slider only).

// One-line sideways slider: edge fades, vertical wheel scrolls sideways, mouse drag. Returns edges() to call after redrawing.
function slider(el){
  const edges=()=>{el.classList.toggle("more-l",el.scrollLeft>2);el.classList.toggle("more-r",el.scrollLeft+el.clientWidth<el.scrollWidth-2)};
  el.addEventListener("scroll",edges,{passive:true}); addEventListener("resize",edges);
  // A vertical mouse wheel scrolls the row sideways
  el.addEventListener("wheel",e=>{if(el.scrollWidth<=el.clientWidth||Math.abs(e.deltaX)>Math.abs(e.deltaY))return; e.preventDefault(); el.scrollLeft+=e.deltaY},{passive:false});
  // Mouse: press and drag the row sideways; a drag is not a tap
  let down=null, moved=false;
  el.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0||el.scrollWidth<=el.clientWidth)return; down={x:e.clientX,l:el.scrollLeft}; moved=false});
  addEventListener("pointermove",e=>{if(!down)return; const dx=e.clientX-down.x; if(!moved&&Math.abs(dx)<5)return; moved=true; el.classList.add("drag"); el.scrollLeft=down.l-dx});
  addEventListener("pointerup",()=>{down=null; el.classList.remove("drag")});
  el.addEventListener("click",e=>{if(moved){e.stopPropagation(); e.preventDefault(); moved=false}},true);
  return edges;
}

// One country selection shared by every page with country chips, saved per browser.
// Stored as the countries switched OFF, so a page that lacks a country (e.g. a test with no questions there) leaves its state alone.
const sharedCountries={
  KEY:"wset2-countries-off",
  // Returns the selected countries among cs, or null if nothing has been saved yet
  load(cs){try{const off=JSON.parse(localStorage.getItem(this.KEY)||"null"); if(Array.isArray(off))return new Set(cs.filter(c=>!off.includes(c)))}catch(e){} return null},
  save(sel,cs){try{const prev=JSON.parse(localStorage.getItem(this.KEY)||"[]"); const keep=Array.isArray(prev)?prev.filter(c=>!cs.includes(c)):[];
    localStorage.setItem(this.KEY,JSON.stringify([...keep,...cs.filter(c=>!sel.has(c))]))}catch(e){}}
};
