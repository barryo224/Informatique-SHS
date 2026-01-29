// CM1 - Allez plus loin en JavaScript
// Array destructuring (comme dans votre fichier)
let mes_notes = [17.5, 12, 18, 15];
let [a, ...rest] = mes_notes;
// console.log(a); // 17.5
// console.log(rest);     // [12, 18, 15]

// Swap rapide sans variable temporaire
let x = 1,
  y = 2;
[x, y] = [y, x]; // x=2, y=1
// console.log(x);

const objet1 = { a: 1, b: 2 };
const { a: a1, b: b1 } = objet1;

// console.log(a1); // 1
// console.log(b1); // 2

// console.log("---- Fonctions avec destructuration ----");
function createObjet([a, b, ...rest] = []) {
  return [a, b, ...rest];
}
// console.log(createObjet([17, 42, 12])); // [17, 42, 12]

// console.log("---- Fonctions avec destructuration d'objets ----");
function createUser({ name: nom, age: age } = {}) {
  return { nom, age };
}
// console.log(createUser({name: "Alice", age: 30})); // {nom: "Alice", age: 30}
// console.log(JSON.parse(JSON.stringify(createUser({name: "Alice", age: 30})))); // {nom: "Alice", age: 30}

// Objet imbriqué
const personnes = [
  {
    nom: "Alain Dupont",
    famille: {
      mere: "Isabelle Dupont",
      pere: {
        nom: "Dupont",
        prenom: "Michel",
      },
      soeur: "Laure Dupont",
    },
    age: 35,
  },
  {
    nom: "Luc Marchetoile",
    famille: {
      mere: "Patricia Marchetoile",
      pere: {
        nom: "Marchetoile",
        prenom: "Jean-Pierre",
      },
      frere: "Yann Marchetoile",
    },
    age: 25,
  },
];

for (const {
  nom: n,
  famille: {
    mere: m,
    pere: { nom: Nom, prenom: Prenom },
  },
  age: a,
} of personnes) {
  //    console.log(`Nom: ${n}
  // Mère: ${m}
  // Nom du Père: ${Nom}
  // Prénom du Père: ${Prenom}
  // Age: ${a}`);
}

// fonctions fléchées
// syntaxe courte : une seule expression, pas d'accolades, pas de return
const sum = (a, b) => a + b;
// console.log(sum(3, 4)); // 7

// si j'ai un block d'instructions, je dois utiliser des accolades
const nb = (a, b) => {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

// console.log(nb(5, 10)); // 10

function Personne() {
  this.age = 0;
  setInterval(() => {
    this.age++;
    // |this| fait bien référence à l'objet personne
  }, 1000);
}
const p = new Personne();
// console.log(p.age); // 0
setTimeout(() => {
//   console.log(p.age); // 5 (après 5 secondes)
}, 5000);       

// La fonction forEach avec une fonction fléchée    
const nombres = [1, 2, 3, 4, 5];
nombres.forEach((nombre) => {
//   console.log(nombre);
});

const tableau = ['a', 'b', 'c'];
tableau.forEach(i => tableau.push(i.toUpperCase()));
// console.log(tableau); // ['a', 'b', 'c', 'A', 'B', 'C']

// map()
const note = ["a", "b", "c"];
note.forEach(element => note[element]);
// console.log(note);
const notes = note.map(element => element.toUpperCase());
// console.log(notes);



const double = (n) => n*2
console.log(double(2))

const add = (a, b) => {
  if(a == 0){
    return b;
  }
  else if(b == 0){
    return 0;
  }
  else{
    return a+b;
  }
}

console.log(add(2, 2));