
function reverseString(str) {
  return str.split("").reverse().join("");
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}


function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

function sumArray(arr) {
  return arr.reduce(function (total, num) {
    return total + num;
  }, 0);
}

function filterArray(arr, condition) {
  return arr.filter(condition);
}


function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacci(terms) {
  const sequence = [0, 1];
  for (let i = 2; i < terms; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence.slice(0, terms);
}



function afficher(idDiv, label, valeur) {
  const div = document.getElementById(idDiv);
  const bloc = document.createElement("div");
  bloc.className = "result";
  bloc.innerHTML = "<strong>" + label + "</strong> : " + valeur;
  div.appendChild(bloc);
}

// --- String ---
afficher("string-results", "reverseString('Bonjour')", reverseString("Bonjour"));
afficher("string-results", "countCharacters('Hello World')", countCharacters("Hello World"));
afficher("string-results", "capitalizeWords('hello world js')", capitalizeWords("hello world js"));

// --- Array ---
const nombres = [3, 7, 1, 9, 4];
afficher("array-results", "findMax([3,7,1,9,4])", findMax(nombres));
afficher("array-results", "findMin([3,7,1,9,4])", findMin(nombres));
afficher("array-results", "sumArray([1,2,3,4,5])", sumArray([1, 2, 3, 4, 5]));
afficher("array-results", "filterArray([1,2,3,4,5,6], n%2===0)",
  filterArray([1, 2, 3, 4, 5, 6], function (n) { return n % 2 === 0; })
);

// --- Math ---
afficher("math-results", "factorial(5)", factorial(5));
afficher("math-results", "isPrime(7)", isPrime(7));
afficher("math-results", "isPrime(10)", isPrime(10));
afficher("math-results", "fibonacci(8)", fibonacci(8).join(", "));