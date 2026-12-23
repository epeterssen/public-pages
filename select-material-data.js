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
const OPTS=["Red fruit","Black fruit","Neither"];
// Regions line for the note: the By Variety note for the grape (QV in select-data.js, which must load first).
const VX=n=>{const v=(typeof QV!=="undefined"?QV:[]).find(q=>q.q===({"Grenache":"Grenache/Garnacha","Pinot Grigio/Gris":"Pinot Gris/Pinot Grigio"}[n]||n)); return v?v.x:""};
// Every question as {c, tag, q, o:options, a:[right], multi, x:note lines, r:regions line (shown under a rule)}.
const RB=SQ.map(q=>({c:q[0],tag:"Black grapes",q:`${q[1]}?`,o:OPTS,a:q[2]==="Both"?["Red fruit","Black fruit"]:[q[2]],multi:1,x:q[3],r:VX(q[1])}));
const CS=WQ.map(q=>({c:q[0],tag:"White grapes",q:`${q[1]}?`,o:["Citrus fruit","Green fruit","Stone fruit","Tropical fruit"],a:q[2],multi:1,x:q[3],r:VX(q[1])}));
