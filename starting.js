

// 1. Inverser une chaîne de caractères
function inverserChaine(chaine) {
  return chaine.split("").reverse().join("");
}

// 2. Compter les caractères
function compterCaracteres(chaine) {
  return chaine.length;
}

// 3. Mise en majuscules des mots
function majusculesDesLettres(phrase) {
  return phrase
    .split(" ")
    .map((mot) => mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase())
    .join(" ");
}



// 4. Trouver le maximum
function trouverMax(tableau) {
  return Math.max(...tableau);
}

// 5. Trouver le minimum
function trouverMin(tableau) {
  return Math.min(...tableau);
}

// 6. Somme d'un tableau
function sommeTableau(tableau) {
  return tableau.reduce((total, element) => total + element, 0);
}

// 7. Filtrer un tableau
function filtrerTableau(tableau, condition) {
  return tableau.filter(condition);
}



// 8. Factorielle
function factorielle(n) {
  if (n < 0) return "Erreur : nombre négatif";
  if (n === 0 || n === 1) return 1;
  return n * factorielle(n - 1);
}

// 9. Vérification des nombres premiers
function estPremier(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// 10. Suite de Fibonacci
function fibonacci(nombreDeTermes) {
  if (nombreDeTermes <= 0) return [];
  if (nombreDeTermes === 1) return [0];

  const suite = [0, 1];
  for (let i = 2; i < nombreDeTermes; i++) {
    suite.push(suite[i - 1] + suite[i - 2]);
  }
  return suite;
}



console.log("=== CHAÎNES DE CARACTÈRES ===");
console.log(inverserChaine("Bonjour"));                     // ruojnoB
console.log(compterCaracteres("Hello World"));              // 11
console.log(majusculesDesLettres("bonjour le monde"));      // Bonjour Le Monde

console.log("\n=== TABLEAUX ===");
const nombres = [3, 7, 1, 9, 4, 6, 2];
console.log("Max :", trouverMax(nombres));                  // 9
console.log("Min :", trouverMin(nombres));                  // 1
console.log("Somme :", sommeTableau(nombres));              // 32
console.log("Pairs :", filtrerTableau(nombres, (n) => n % 2 === 0)); // [4, 6, 2]

console.log("\n=== MATHÉMATIQUES ===");
console.log("Factorielle de 5 :", factorielle(5));          // 120
console.log("7 est premier ?", estPremier(7));              // true
console.log("10 est premier ?", estPremier(10));            // false
console.log("Fibonacci (8 termes) :", fibonacci(8));        // [0,1,1,2,3,5,8,13]