/* // 1. Import Express
const express = require("express");

// 2. Kreiraj Express aplikacija
const app = express();

// 3. Napravi ruta za GET na root '/'
app.get("/", (req, res) => {
  const broj = 12;

  if (broj < 12) {
    console.log("brojot e mal");
    res.send("Bibence");
  } else {
    console.log("brojot e golem");
    res.send("Vace");
  }

  console.log("Moja prva node.js aplikacija");
});


// 4. Startuvaj server na port 3000
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});


console.log(__dirname);
// console.log(process)
console.log(__filename);
// setInterval(()=>{
//     console.log("ja")},
//     1000

// )

sayHi=(ime)=>{
    console.log(`Zdravo, ${ime}`)
}

sayHi("Bibe");

console.log("NODE Env:", process.env.NODE_ENV);

const iminja = module.require("./iminja")
const prikazNaIme = module.require("./prikaz")
prikazNaIme(iminja.ime2);
console.log(module) */


