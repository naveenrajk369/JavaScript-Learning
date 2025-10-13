function validator(str) {
  let braces = ["{", "}"];
  let brackets = ["[", "]"];
  let parentheses = ["(", ")"];
  let openers = ["{", "[", "("];
  let closers = ["}", "]", ")"];
  let stack = [];

  for (const [i, val] of str.entries()) {
    if (stack.length === 0 && closers.includes(val)) {
      return false;
    } else if (openers.includes(val)) {
      stack.push(val);
    } else if (closers.includes(val)) {
      if (stack.length > 0) {
        const flag = stack.pop();

        if (
          !(
            (braces.includes(val) && braces.includes(flag)) ||
            (brackets.includes(val) && brackets.includes(flag)) ||
            (parentheses.includes(val) && parentheses.includes(flag))
          )
        ) {
          return false;
        }
      }
    }
  }

  if (stack.length === 0) {
    return true;
  } else {
    return false;
  }
}

let input = prompt("Enter a  Series of Brackets");

console.log(validator(input.split("")));
