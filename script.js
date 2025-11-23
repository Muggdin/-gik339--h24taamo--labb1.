/* ============================================
   UPPGIFT 2 – VARIABLER OCH SCOPE
   ============================================ */

   {
    var a = 10;
    let b = 20;
    const c = 30;

    console.log("Inuti blocket:", a, b, c);
}

// Test loggar
console.log("Utanför blocket – var a:", a);
// console.log("b:", b);   → Ger fel (let är blockscope)
// console.log("c:", c);   → Ger fel (const är blockscope)

/*
Reflektion uppgift 2:
1. "var" ignorerar block och är därför synlig både i och utanför blocket.
   "let" och "const" har blockscope, alltså fungerar de endast inuti blocket { }.
   Det är därför console.log(b) och console.log(c) utanför blocket ger fel.

2. Om man console.loggar innan blocket är variablerna inte synliga ännu.
   Inuti blocket syns alla tre.
   Utanför blocket syns bara "var", eftersom let/const inte gäller utanför blocket.
*/



/* ============================================
   UPPGIFT 3 – JÄMFÖRELSER OCH SPECIALVÄRDEN
   ============================================ */

console.log("'3' == 3:", '3' == 3);       // true (typkonvertering sker)
console.log("'3' === 3:", '3' === 3);     // false (olika datatyper)

console.log("NaN === NaN:", NaN === NaN); // alltid false

console.log("null == undefined:", null == undefined);     // true (särregel)
console.log("null === undefined:", null === undefined);   // false (olika typer)

// Ternary: är undefined truthy eller falsy?
let result = undefined ? "truthy" : "falsy";
console.log("undefined är:", result);

/*
Reflektion uppgift 3:
1. == gör typkonvertering, därför är '3' == 3 true.
   === jämför både värde och typ → därför false.
   null == undefined är true eftersom JavaScript har en speciell regel.
   null === undefined är false eftersom typerna skiljer sig.
   NaN === NaN är false, eftersom NaN aldrig är lika med något – inte ens sig själv.

2. Ett uttryck som står ensamt (t.ex. i en ternary eller en if-sats) tolkas som ett boolean-värde.
   JavaScript avgör om värdet är truthy eller falsy. Undefined är falsy.

3. NaN = resultat av ogiltiga matematiska beräkningar.
   undefined = en variabel som saknar värde.
   null = ett avsiktligt “tomt” värde.
*/



/* ============================================
   UPPGIFT 4 – FUNKTIONER
   ============================================ */

// Funktion greet
function greet(name) {
    return "Hej " + name;
}

// Testanrop
console.log(greet("Mikaela"));

// Variabel med samma namn som parametern
let name = "Sara";

// Testa utskrifter
console.log("Global name:", name);

function testName() {
    console.log("Inuti funktionen, parameter skymmer global:", name);
}

testName();

/*
Reflektion uppgift 4:
1. Funktionsdeklarationer (function greet() {}) kan anropas innan de definieras.
   Funktionsuttryck (const f = function() {}) och arrowfunktioner (const f = () => {}) 
   måste definieras innan de anropas. Jag valde funktionsdeklaration för enkelhetens skull.

2. En funktionsdeklaration hoistas, alltså kan man kalla på funktionen innan koden nått dit.
   Funktionsuttryck och arrowfunktioner hoistas inte på samma sätt.

3. Om parametern heter "name" inuti funktionen skymmer den den globala variabeln "name".
   Det betyder att funktionen använder sin egen parameter, inte den globala variabeln.

4. En parameter är ett namn som står i funktionshuvudet.
   Ett argument är värdet man skickar in.
   En variabel är ett allmänt lagrat värde i koden.
*/
