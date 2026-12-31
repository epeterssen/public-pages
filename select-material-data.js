// Select test data (wset2-select-material.html, also read by Remember and the home page ★ count).
// Black grapes in the Signatures tab (Variety / Style Profile): [chapter, grape, answer, fruit lines shown after answering].
// Answer from the whole row (Signature, Cooler, Warmer): red fruit, black fruit, both or neither ("Both" = select Red fruit and Black fruit; multi-answer).
// Rebuild from profiles.html when the Signatures table changes.
const SQ=[[6,"Pinot Noir","Red fruit",["Red fruit (strawberry, raspberry, red cherry)","Cooler: Red fruit (fresh)","Warmer: Red fruit (cooked)"]],
[7,"Zinfandel/Primitivo","Both",["Red and black fruit (raspberry, blueberry, blackberry)","Cooler: Red fruit (strawberry, raspberry)","Warmer: Black fruit (black plum, blackberry, blueberry)"]],
[14,"Merlot","Both",["Cooler: Red fruit (fresh, strawberry, red plum)","Warmer: Black fruit (cooked, blackberry, black plum)"]],
[15,"Cabernet Sauvignon","Black fruit",["Black fruit (pronounced, blackcurrant, black cherry)","Warmer: Black fruit (cooked)"]],
[16,"Syrah/Shiraz","Black fruit",["Black fruit","Cooler: Black fruit (fresh, black cherry, blackberry)","Warmer: Black fruit (cooked)"]],
[17,"Gamay","Red fruit",["Red fruit (raspberry, red cherry, red plum)"]],
[18,"Grenache","Red fruit",["Red fruit (strawberry, red plum, red cherry)"]],
[19,"Tempranillo","Both",["Red fruit (strawberry, red cherry)","Black fruit (blackberry, black plum)"]],
[20,"Carmenère","Black fruit",["Black fruit (fresh, blackberry)","Warmer: Black fruit (fresh, blackberry)"]],
[20,"Malbec","Black fruit",["Black fruit (blackberry, black plum)"]],
[20,"Pinotage","Red fruit",["Red fruit (strawberry, raspberry, red cherry)"]],
[22,"Nebbiolo","Red fruit",["Red fruit (red cherry, red plum)"]],
[22,"Barbera","Red fruit",["Red fruit (red cherry, red plum)"]],
[22,"Corvina","Red fruit",["Red fruit (red cherry, red plum)"]],
[23,"Sangiovese","Red fruit",["Red fruit (red cherry, red plum)"]],
[23,"Montepulciano","Black fruit",["Black fruit (black plum, black cherry)"]]];
// White grapes in the Signatures tab: [chapter, grape, [right categories], fruit lines]. Multi-answer, from the whole row.
const WQ=[[8,"Riesling",["Citrus fruit","Green fruit","Stone fruit","Tropical fruit"],
["Cooler: Citrus fruit (lemon, lime)","Cooler: Green fruit (apple, pear)","Warmer: Stone fruit (peach, apricot)","Warmer: Tropical fruit (mango, pineapple)"]],
[9,"Chenin Blanc",["Citrus fruit","Green fruit","Stone fruit","Tropical fruit"],
["Cooler: Citrus fruit (lemon)","Cooler: Green fruit (apple)","Warmer: Stone fruit (peach)","Warmer: Tropical fruit (pineapple, mango)"]],
[9,"Sémillon/Semillon",["Citrus fruit","Green fruit"],
["Citrus fruit (lemon)","Green fruit (apple)"]],
[9,"Furmint",["Stone fruit"],
["Stone fruit (apricot)"]],
[10,"Chardonnay",["Citrus fruit","Green fruit","Stone fruit","Tropical fruit"],
["Cooler: Citrus fruit (lemon)","Cooler: Green fruit (apple, pear)","Warmer: Stone fruit (peach)","Warmer: Tropical fruit (pineapple, banana)"]],
[11,"Sauvignon Blanc",["Citrus fruit","Green fruit","Stone fruit","Tropical fruit"],
["Cooler: Citrus fruit (grapefruit)","Cooler: Green fruit (apple, gooseberry)","Warmer: Stone fruit (peach)","Warmer: Tropical fruit (passion fruit)"]],
[12,"Pinot Grigio/Gris",["Citrus fruit","Green fruit","Stone fruit","Tropical fruit"],
["Cooler: Citrus fruit (lemon)","Cooler: Green fruit (pear)","Warmer: Citrus fruit (lemon)","Warmer: Stone fruit (peach)","Warmer: Tropical fruit (mango, banana)"]],
[13,"Gewurztraminer",["Stone fruit","Tropical fruit"],
["Stone fruit (peach, apricot)","Tropical fruit (lychee)"]],
[13,"Viognier",["Stone fruit"],
["Stone fruit (peach, apricot)"]],
[13,"Albariño",["Citrus fruit","Stone fruit"],
["Citrus fruit (lemon, grapefruit)","Stone fruit (peach, apricot)"]],
[21,"Cortese",["Citrus fruit","Green fruit"],
["Citrus fruit (lemon)","Green fruit (apple, pear)"]],
[21,"Garganega",["Citrus fruit","Green fruit","Stone fruit"],
["Citrus fruit (lemon)","Green fruit (apple, pear)","Stone fruit (peach)"]],
[21,"Verdicchio",["Citrus fruit","Green fruit"],
["Citrus fruit (lemon)","Green fruit (apple, pear)"]],
[21,"Fiano",["Stone fruit","Tropical fruit"],
["Stone fruit (peach)","Tropical fruit (melon, mango)"]]];
const OPTS=["Red fruit","Black fruit"];   // "Neither" dropped 2026-12-30 (no grape is neither; the page’s All/None button sits in its place)
// Regions line for the note: the By Variety note for the grape (QV in select-data.js, which must load first).
const VX=n=>{const v=(typeof QV!=="undefined"?QV:[]).find(q=>q.q===({"Grenache":"Grenache/Garnacha","Pinot Grigio/Gris":"Pinot Gris/Pinot Grigio"}[n]||n)); if(!v)return ""; const M={}; (typeof QR!=="undefined"?QR:[]).forEach(r=>{if(r.m)M[r.q]=r.m.split(" – ")[0]}); const i=v.x.indexOf(": "); return v.x.slice(0,i+2)+v.x.slice(i+2).replace(/.$/,"").split(", ").map(n=>M[n]?n+" ("+M[n]+")":n).join(", ")+"."};
// Every question as {c, tag, q, o:options, a:[right], multi, x:note lines, r:regions line (shown under a rule)}.
const RB=SQ.map(q=>({c:q[0],tag:"Black grapes",q:`${q[1]}?`,o:OPTS,a:q[2]==="Both"?["Red fruit","Black fruit"]:[q[2]],multi:1,fruit:1,x:q[3],r:VX(q[1])}));
const CS=WQ.map(q=>({c:q[0],tag:"White grapes",q:`${q[1]}?`,o:["Citrus fruit","Green fruit","Stone fruit","Tropical fruit"],a:q[2],multi:1,fruit:1,x:q[3],r:VX(q[1])}));
// Other notes (every grape in Signatures): [chapter, grape, [right groups], note lines]; everything but red/black/citrus/green/stone/tropical fruit,
// structure and process lines. A grape with none has the answer None. Multi-answer.
const NOPTS=["Dried fruit","Floral","Herbaceous","Herbal","Spice","MLC","Lees","Oak","Tertiary (bottle)","Tertiary (oxidation)","Other","None"];
const NQ=[[6,"Pinot Noir",["None"],[]],
[7,"Zinfandel/Primitivo",["Dried fruit"],["Dried fruit (raisin, prune)","Warmer: Dried fruit (raisin, prune)"]],
[8,"Riesling",["Floral","Dried fruit","Tertiary (bottle)"],["Bottle age (honey, petrol)","Cooler: Floral (blossom)","Warmer: Dried fruit (dried apricot)"]],
[9,"Chenin Blanc",["None"],[]],
[9,"Sémillon/Semillon",["Herbaceous","Tertiary (bottle)"],["Herbaceous (grass)","Bottle age (dried fruit, honey, nuts)"]],
[9,"Furmint",["Tertiary (oxidation)"],["Oxidation (dried fruit, caramel, nuts)"]],
[10,"Chardonnay",["MLC","Lees","Oak","Other"],["MLC (butter, cream)","Lees (bread, biscuit)","Oak (smoke, vanilla, coconut)","Cooler: Other (wet stones)"]],
[11,"Sauvignon Blanc",["Herbaceous","Other"],["Herbaceous (pronounced, grass, capsicum, asparagus)","Cooler: Other (wet stones)"]],
[12,"Pinot Grigio/Gris",["None"],[]],
[13,"Gewurztraminer",["Floral"],["Floral (pronounced, rose)"]],
[13,"Viognier",["Floral"],["Floral (pronounced, blossom)"]],
[13,"Albariño",["None"],[]],
[14,"Merlot",["Herbaceous","Tertiary (bottle)"],["Bottle age (dried fruit, tobacco)","Cooler: Herbaceous (capsicum)"]],
[15,"Cabernet Sauvignon",["Herbaceous","Herbal"],["Herbaceous (capsicum)","Herbal (mint)"]],
[16,"Syrah/Shiraz",["Herbal","Spice","Tertiary (bottle)"],["Spice (black pepper)","Bottle age (dried fruit, earth, meat, leather)","Cooler: Herbal","Cooler: Spice (black pepper)","Warmer: Spice (liquorice)"]],
[17,"Gamay",["Other"],["Other (candy)"]],
[18,"Grenache",["Spice"],["Spice (white pepper, liquorice)"]],
[19,"Tempranillo",["Oak"],["New oak (vanilla, smoke, cedar)"]],
[20,"Carmenère",["Herbaceous","Oak"],["Oak (coffee, chocolate)","Cooler: Herbaceous (capsicum, tomato leaf)"]],
[20,"Malbec",["Oak"],["New oak (clove, vanilla)"]],
[20,"Pinotage",["Oak"],["Oak (coffee, chocolate, smoke)"]],
[21,"Cortese",["Floral"],["Floral (blossom)"]],
[21,"Garganega",["None"],[]],
[21,"Verdicchio",["Herbal"],["Herbal (fennel)"]],
[21,"Fiano",["None"],[]],
[22,"Nebbiolo",["Herbal","Floral","Tertiary (bottle)"],["Herbal (dried herbs)","Floral (rose, violet)","Bottle age (mushroom, tobacco, leather)"]],
[22,"Barbera",["Spice"],["Spice (black pepper)"]],
[22,"Corvina",["None"],[]],
[23,"Sangiovese",["Herbal"],["Herbal (dried herbs)"]],
[23,"Montepulciano",["None"],[]]];
const NT=NQ.map(q=>({c:q[0],tag:"Other notes",q:`${q[1]}?`,id:"notes|"+q[1]+"?",o:NOPTS,pool:1,a:q[2],multi:1,x:q[3].length?q[3]:["None beyond fruit."],r:VX(q[1])}));
// Other notes split by grape colour (black = the Red | Black grapes) for the Other (Black) / Other (White) chips.
const NB=NT.filter(q=>SQ.some(r=>r[1]+"?"===q.q)), NW=NT.filter(q=>!NB.includes(q));
// Every Select question; star key "s"+hash("selmat|"+(q.id||q.q)) (id keeps the same grape in two sets apart).
const SMALL=[...RB,...CS,...NT];
// Other notes: 4 options per showing: the right groups, None (only with 1–2 right; left off about 1 in 3), random wrong groups; in NOPTS order. Called by Select and Remember before each card.
const deal4=q=>{if(!q.pool) return; const w=NOPTS.filter(o=>!q.a.includes(o)&&o!=="None").sort(()=>Math.random()-.5), pick=[...q.a];
  if(!pick.includes("None")&&pick.length<3&&Math.random()<.65) pick.push("None"); /* not with 3+ right: None would be the one wrong option and give the answer away */ pick.push(...w.slice(0,4-pick.length)); q.o=NOPTS.filter(o=>pick.includes(o))};
