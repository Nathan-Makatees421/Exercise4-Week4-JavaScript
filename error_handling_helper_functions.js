// TODO: Create a function that validates user input
function validate(age) {
  if (age >= 18) {
    return "You are 18 or older"
  }else{
    return "You are not 18 or older"
  }
}
console.log(validate(17));

// TODO: Create a function that demonstrates multiple error types
function first() {
  try {
    let name = 'Nathan';
    console.log(name.toUpperCase());
  } catch (error) {
    console.log(error.first); 
  }
}
first()

// TODO: Create a collection of helper functions for string manipulation
function greet(name) {
  return "Hello " + name.split("");
}
console.log(greet("Nathan"));

// TODO: Create helper functions for array operations
function add(array, items) {
  array.push(items);
  return array;
}
console.log(add([1, 4, 5, 6], 10));
