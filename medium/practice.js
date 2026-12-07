/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */

var addTwoNumbers = function(l1, l2) {
    let dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;

    while(li !== null || l2 !== null || carry !== 0) {
        let x = l1 !== null ? li.val : 0;
        let y = l2 !== null ? l2.val : 0;

        let sum = x + y + carry;
        let digit  = sum % 10;
        carry = Math.floor(sum/10)

        current.next = new ListNode(digit);
        current = current.next; 

        if (l1 !== null) l1 = l1.next;
        if (l2 !== null) l2 = l2.next;


    }
    return dummy.next;
};


// Example of switch statement
// let day = 3;

// switch(day) {
//     case 1 :
//         console.log('Monday');
//         break;
//     case 2 :
//         console.log('Tuesday');  
//         break;
//     case 3 : 
//         console.log('Wednesday');
//         break;
//     case 4 :
//         console.log('Thursday');
//         break;
//     case 5 :
//         console.log('Friday');
//         break;
        
//     default: 
//         console.log('Invalid day');
// }

// let trafficLight = 'red';

// switch(trafficLight) {
//     case 'red': 
//         console.log('Stop');
//         break;
//     case 'yellow':
//         console.log('Get ready');
//         break;   

//     case 'green':
//         console.log('Go');
//         break;
//     default : 
//         console.log('Invalid traffic light color');    
// }

// let day = 'saturday';

// switch(day) {
//     case 'saturday':
//     case 'sunday':
//         console.log('It is weekend');
//         break;
        
//     case 'monday':
//     case 'tuesday':
//     case 'wednesday':
//     case 'thursday':
//     case 'friday':
//         console.log('It is a weekday');
//         break;
//     default:
//         console.log('Invalid day');                        
// }


var twoSum = function(nums, target) {
    for (i = 0; i < nums.length; i++) {
        for (j= i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target ) {
                return [i,j]
            }
        }
    }
};

console.log(twoSum([3, 2, 4], 6))

var isAnagram = function(s, t) {
    let frequency = {};
    if (s.length !== t.length) {
        return false
    }

    for (let i = 0; i < s.length; i++) {
        let character = s[i];
        if (frequency[character]) {
            frequency[character]++
        } else {
            frequency[character] = 1
        }
        // return frequency;
    }
    
    for (let i = 0; i < t.length; i++) {
        let char = t[i];
        if (!frequency[char]){
            return false
        } 
        frequency[char]--
       
    }
    
    return true;
    
};

console.log (isAnagram('anagram', 'nagaram'))



var maxProfit = function(prices) {
    let minPrice = prices[0];
    let maxProfit = 0;

    for (let i = 1; i < prices.length; i++) {
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        } else {
            let profit = prices[i] - minPrice;

            if (profit > maxProfit) {
                maxProfit = profit;
            }
        }
    }

    return maxProfit;
};

console.log(maxProfit([7, 1, 5, 3, 6, 4]));


var containsDuplicate = function(nums) {
    let frequency = {};
    for (let i = 0; i < nums.length; i++) {
        let character = nums[i];
        if (frequency[character]) {
            frequency[character]++
        } else {
            frequency[character] = 1
        }
        if (frequency[character] > 1 ) {
            return true
        }
        
    }
    return false
    
    
};

console.log(containsDuplicate([1, 2, 3, 1]))