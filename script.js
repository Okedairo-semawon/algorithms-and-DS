// Given an array of integers nums and an integer target, return the indices of the two numbers whose sum equals the target.

// You must not use the same element twice.

let nums = [2, 7, 11, 15];
let target = 9;


const twoSum = (nums, target) => {

    for(let i =0; i < nums.length; i++) {
        for (let j = i +1; j< nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
}

console.log(twoSum([2, 7, 11, 15], 9));

// solve question 1 in 0logn

// question 2
// Write a JavaScript function that accepts an array of numbers and returns the largest number.

// let numbers = [4, 12, 7, 25, 9];

// const findLargestNumbert = (numbers) => {
//     let largest = numbers[0];

//     for(i = 1; i < numbers.length; i++) {
//         if (numbers[i] > largest) {
//             largest = numbers[i];
//         }
       
//     }
//     return largest;
// }

// console.log(findLargestNumbert([4, 12, 7, 25, 9]));

// Find the second largest number
let numbers = [10, 5, 20, 8, 15];

const findSecondLargestNumber = (numbers) => {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (i = 0; i < numbers.length; i++) {
        if(numbers[i] > largest) {
            secondLargest = largest;
            largest = numbers[i];

        } else if (numbers[i] > secondLargest ) {
            secondLargest = numbers[i];
        }
    }
    return secondLargest;
}
// console.log(findSecondLargestNumber([10, 5, 20, 8, 15]));

// Given an array of numbers, write a JavaScript function that counts how many times each number appears.

let numbs = [2, 3, 2, 5, 3, 2, 8];

const countNumbers = (numbs) => {
    let frequency = {};
    for (let i = 0; i < numbs.length; i++) {
        let number = numbs[i];
        if (frequency[number]) {
            frequency[number]++;
        } else {
            frequency[number] = 1;
        }
    }
    return frequency;

}
// console.log(countNumbers([2, 3, 2, 5, 3, 2, 8]));

// Given a string, find the first character that appears only once.

// let word = 'swiss'

// const firstUniqueCharacter = (word) => {
//     const frequency = {};

//     for (let i = 0; i < word.length; i++) {
//         let char = word[i];
//         if (frequency[char]) {
//             frequency[char]++;
//         } else {
//             frequency[char] = 1;
//         }

//     }
//     // let's check for non-repeating characters
//     for (let i = 0; i < word.length; i++) {
//         let char = word[1];
//         if (frequency[char] === 1) {
//             return char
//         }
//     }
//     return null
// }
// console.log(firstUniqueCharacter('swiss'));


// checking is two string are anagrams of each other
let str1 = 'listen';
let str2 = 'silent';

const isAnagram = (str1, str2) => {
    let frequency = {}

    if (str1.length !== str2.length) {
        return false
    }

    for (let i = 0; i < str1.length; i++) {

        let char = str1[i];
        if (frequency[char] ) {
            frequency[char]++
        } else {
            frequency[char] = 1
        }
    } 

    for (let i = 0; i < str2.length; i++) {
        let char2 = str2[i];

        if (!frequency[char2] || frequency[char2] === 0) {
            return false;
        }
        frequency[char2]--;
    }
    return true
   
    
}
// console.log(isAnagram(str1, str2))

const isStudent = 'true';
const hasId = 'true';

console.log(isStudent && hasId)