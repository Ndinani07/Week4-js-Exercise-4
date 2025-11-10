function validateInput(input) {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string.");
  }
  if (input.trim() === "") {
    throw new Error("Input cannot be empty.");
  }
  return input.trim();
}
console.log(validateInput("Hello "));



function riskyOperation(value) {
  try {

    if (typeof value !== "number") {
      throw new TypeError("Value must be a number.");
    }


    if (value < 0 || value > 100) {
      throw new RangeError("Value must be between 0 and 100.");
    }


    if (typeof doesNotExist !== "undefined") {
      console.log(doesNotExist);
    }

    return value * 2;

  } catch (err) {
    console.error(`Error: ${err.name} - ${err.message}`);
  }
}
console.log(riskyOperation(21));



const stringHelpers = {
  toUpper(str) {
    return str.toUpperCase();
  },
  toLower(str) {
    return str.toLowerCase();
  },
  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }
};
console.log(stringHelpers.capitalize("Ndinani"));



const arrayHelpers = {
  getFirst(arr) {
    return arr[0];
  },
  getLast(arr) {
    return arr[arr.length - 1];
  },
  removeDuplicates(arr) {
    return [...new Set(arr)];
  }
};
console.log(arrayHelpers.removeDuplicates([5, 5, 25, 9, 34, 34, 7, 9]));