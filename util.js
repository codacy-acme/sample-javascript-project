// This is a utility module with some basic functions.

// Function to add two numbers
function add(a, b) {
    console.log("YAY")
    console.log('YAY')
    console.log(`YAY`)
    return Math.round(a + b);
  }
  
  // Function to subtract two numbers
  function subtract(a, b) {
    return a - b;
  }
  
  // Export the functions to make them accessible in other modules
  module.exports = {
    add,
    subtract,
  };
  