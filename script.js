// --- SNIPPET 1: Syntax Error (Missing brace/closing tag) ---
function greet() {
  console.log("Hello, World!");
// Missing closing brace '}'

// --- SNIPPET 2: Runtime Error (Reference Error) ---
function calculateSum() {
  let a = 10;
  let b = 20;
  console.log(sum); // 'sum' is not defined; intended to be a + b
}

// --- SNIPPET 3: Logical/Runtime Error (Scope Issue) ---
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("Index: " + i); // Will print "Index: 3" three times
  }, 100);
}

// --- FIX 1: Syntax Error ---
function greet() {
  console.log("Hello, World!");
}
greet();

// --- FIX 2: Runtime Error ---
function calculateSum() {
  let a = 10;
  let b = 20;
  let sum = a + b; // Define the variable
  console.log("Sum: " + sum);
}
calculateSum();

// --- FIX 3: Logical/Runtime Error ---
// Changed 'var' to 'let' to fix block scoping
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("Index: " + i); 
  }, 100);
}
