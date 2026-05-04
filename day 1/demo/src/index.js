/**
 *
 * @returns {Number} The result of summation.
 * @param {Number} a first number to add.
 * @param {Number} b second number to add.
 **/
const sum = (a, b) => {
  if(typeof a !="number" || typeof b!="number")
    throw new Error()
  return a+b
}

/**
 * @return {Array<number>} an array with the specified length. the array elements will be from 0 to the length(value of length not included) .
 * @param {number} length number of elements
 * @example createArray(3) => [0,1,2]
 * @example createArray(5) => [0,1,2,3,4]
 */

const createArray = (length) => {
  return Array.from(Array(length).keys());
};



/**
 * Calculates the average of numbers in an array.
 * @param {number[]} arr The array of numbers.
 * @returns {number} The average value.
 * @example average([2,4,6]) => 4
 */
const average = (arr) => {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
};



/**
 * Checks whether a string is a palindrome.
 * @param {string} str The string to check.
 * @returns {boolean} True if palindrome, false otherwise.
 * @example isPalindrome("Noon") => true
 * @example isPalindrome("race car") => true
 * @example isPalindrome("hello") => false
 */
const isPalindrome = (str) => {
  const normalized = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return normalized === normalized.split("").reverse().join("");
};



module.exports= {sum,createArray,isPalindrome,average}