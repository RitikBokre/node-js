// function reverseDigitToNum(digit, radix = 10) {
//   let num = 0;
//   for (let i = 0; i < digit.length; i++) {
//     const item = Math.pow(radix, i);
//     num += item * digit[i];
//   }
//   return num;
// }

function digitToNum(digit, radix = 10) {
  function getDigit(num) {
    switch (num) {
      case "a":
      case "A":
        return 10;
      case "b":
      case "B":
        return 11;
      case "c":
      case "C":
        return 12;
      case "d":
      case "D":
        return 13;
      case "e":
      case "E":
        return 14;
      case "f":
      case "F":
        return 15;
      default:
        return num;
    }
  }

  let num = 0;
  for (let i = 0; i < digit.length; i++) {
    num = num * radix + getDigit(digit[i]);
  }
  return num;
}

// octal num support
console.log(digitToNum(digit, 8));
console.log(0o2465);

const digit = [2, 4, 6, 5];
const num = [7, 3, 2, "a"];

