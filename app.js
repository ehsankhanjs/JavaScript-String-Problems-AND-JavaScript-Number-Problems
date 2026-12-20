
// // 1. Round a Number

// const num = 4.7;

// console.log(Math.round(num));


// // 2. Ceil a Decimal

// const num2 = 5.3;

// console.log(Math.ceil(num2));


// // 3. Floor a Decimal

// const num3 = 8.9;

// console.log(Math.floor(num3));


// // 4. Generate a Random Number (0–1)

// function randomNumber() {
//     return Math.random();
// }

// console.log(randomNumber());


// // 5. Random Integer (0–9)

// const randomNum = Math.floor(Math.random() * 10);

// console.log(randomNum);


// // 6. Random Integer (1–100)

// const randomNum2 = Math.floor(Math.random() * 100) + 1;

// console.log(randomNum2);


// // 7. Convert String to Integer

// const value = "42";

// const result = parseInt(value);

// console.log(result);


// // 8. Convert String to Float

// const value2 = "3.14159";

// const result2 = parseFloat(value2);

// console.log(result2);


// // 9. Round User Input

function roundInput() {
    const input = document.querySelector("#number").value;

    const rounded = Math.round(input);

    document.querySelector("#result").innerText = rounded;
}


// // 10. Dice Simulator

// function diceRoll() {
//     return Math.floor(Math.random() * 6) + 1;
// }

// console.log(diceRoll());


// // 11. Temperature Rounding

// const temperature = 36.6;

// console.log(Math.round(temperature));


// // 12. Ceil Shopping Price

// const price = 9.25;

// const finalPrice = Math.ceil(price);

// console.log(finalPrice);


// // 13. Parse and Add

// const number1 = "10";
// const number2 = "5.5";

// const total = parseInt(number1) + parseFloat(number2);

// console.log(total);


// // 14. Random Even Number (2–20)

// const evenNumber = Math.floor(Math.random() * 10) * 2 + 2;

// console.log(evenNumber);


// // 15. Check if Parsed Value is a Number

// function checkNumber(input) {
//     const number = parseInt(input);

//     if (!isNaN(number)) {
//         return true;
//     } else {
//         return false;
//     }
// }

// console.log(checkNumber("25"));


// // 16. Round All Prices in Array

// const prices = [10.5, 20.7, 30.2, 40.8];

// let roundedPrices = [];

// for (let i = 0; i < prices.length; i++) {
//     roundedPrices.push(Math.round(prices[i]));
// }

// console.log(roundedPrices);


// // 17. Simulate Coin Toss

// function coinToss() {
//     const random = Math.random();

//     if (random < 0.5) {
//         return "Heads";
//     } else {
//         return "Tails";
//     }
// }

// console.log(coinToss());


// // 18. Random Integer within Range (Min–Max)

// function randomRange(min, max) {
//     return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// console.log(randomRange(10, 50));


// // 19. Extract Number from Text

// const text = "Total: 45.90 USD";

// const amount = parseFloat(text.replace("Total: ", ""));

// console.log(amount);


// // 20. Round to Nearest 0.5

// const number = 4.3;

// const rounded = Math.round(number * 2) / 2;

// console.log(rounded);




console.log('20 QUESTION ');

// STOONIC AI 



// 1. Lowercase Name

function lowerName(name) {
    return name.toLowerCase();
}

console.log(lowerName("ALI"));


// 2. Uppercase Shouting

function upperName(text) {
    return text.toUpperCase();
}

console.log(upperName("hello"));


// 3. Count Characters

function countCharacters(str) {
    return str.length;
}

console.log(countCharacters("JavaScript"));


// 4. First Character

function firstCharacter(str) {
    return str.charAt(0);
}

console.log(firstCharacter("Hello"));


// 5. Last Character

function lastCharacter(str) {
    return str.charAt(str.length - 1);
}

console.log(lastCharacter("Hello"));


// 6. Find Position of Word

const sentence = "I like apple and mango";

console.log(sentence.indexOf("apple"));


// 7. Extract First Word

const text = "JavaScript is very easy";

const firstWord = text.slice(0, text.indexOf(" "));

console.log(firstWord);


// 8. Replace a Word

const sentence2 = "This is a bad day";

const newSentence = sentence2.replace("bad", "good");

console.log(newSentence);


// 9. Replace All Vowels

const text2 = "hello world";

const result = text2.replaceAll(/[aeiou]/gi, "*");

console.log(result);


// 10. Split Sentence into Words

const sentence3 = "I love JavaScript";

const words = sentence3.split(" ");

console.log(words);


// 11. Capitalize First Letter

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

console.log(capitalize("hello"));


// 12. Find Second Word

function secondWord(sentence) {
    const words = sentence.split(" ");
    return words[1];
}

console.log(secondWord("I love coding"));


// 13. Censor a Word

const sentence4 = "You are dumb and very dumb";

const censored = sentence4.replaceAll("dumb", "****");

console.log(censored);


// 14. Count Words in Sentence

const sentence5 = "I love learning JavaScript";

const wordCount = sentence5.split(" ").length;

console.log(wordCount);


// 15. Check if Word Exists

function checkWord(text, word) {
    return text.indexOf(word) !== -1;
}

console.log(checkWord("I love my cat", "cat"));


// 16. Extract Domain from Email

function getDomain(email) {
    return email.slice(email.indexOf("@") + 1);
}

console.log(getDomain("ali@gmail.com"));


// 17. Reverse Words in Sentence

const sentence6 = "I love JavaScript";

const reversedWords = sentence6.split(" ").reverse().join(" ");

console.log(reversedWords);


// 18. Check Palindrome (Basic)

function palindrome(word) {
    word = word.toLowerCase();

    const reverse = word.split("").reverse().join("");

    return word === reverse;
}

console.log(palindrome("Madam"));


// 19. Count Vowels

function countVowels(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        let char = str.charAt(i).toLowerCase();

        if ("aeiou".indexOf(char) !== -1) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("JavaScript"));


// 20. Alternate Case Converter

function alternateCase(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (i % 2 === 0) {
            result += str.charAt(i).toUpperCase();
        } else {
            result += str.charAt(i).toLowerCase();
        }
    }

    return result;
}

console.log(alternateCase("hello"));


// 21. Title Casing a Sentence

function titleCase(sentence) {
    const words = sentence.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        result.push(
            words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase()
        );
    }

    return result.join(" ");
}

console.log(titleCase("hello world javascript"));


// 22. Remove Duplicate Words

function removeDuplicates(sentence) {
    const words = sentence.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        if (!result.some(word => word.toLowerCase() === words[i].toLowerCase())) {
            result.push(words[i]);
        }
    }

    return result.join(" ");
}

console.log(removeDuplicates("Hello hello world World"));


// 23. Mask Email Address

function maskEmail(email) {
    const parts = email.split("@");

    return parts[0].charAt(0) + "***@" + parts[1];
}

console.log(maskEmail("john.doe@example.com"));


// 24. Find Most Frequent Word

function mostFrequentWord(sentence) {
    const words = sentence.toLowerCase().split(" ");
    let maxCount = 0;
    let mostWord = "";

    for (let i = 0; i < words.length; i++) {
        let count = 0;

        for (let j = 0; j < words.length; j++) {
            if (words[i] === words[j]) {
                count++;
            }
        }

        if (count > maxCount) {
            maxCount = count;
            mostWord = words[i];
        }
    }

    return mostWord;
}

console.log(mostFrequentWord("apple mango apple banana apple mango"));


// 25. Abbreviate a Full Name

function abbreviateName(name) {
    const words = name.split(" ");
    let result = "";

    for (let i = 0; i < words.length; i++) {
        result += words[i].charAt(0).toUpperCase() + ".";
    }

    return result;
}

console.log(abbreviateName("John Ronald Reuel Tolkien"));


// 26. Check if Anagram

function checkAnagram(str1, str2) {
    const word1 = str1.toLowerCase().split("").sort().join("");
    const word2 = str2.toLowerCase().split("").sort().join("");

    return word1 === word2;
}

console.log(checkAnagram("listen", "silent"));


// 27. Find All Word Positions

function findPositions(sentence, word) {
    const words = sentence.toLowerCase().split(" ");
    let positions = [];

    for (let i = 0; i < words.length; i++) {
        if (words[i] === word.toLowerCase()) {
            positions.push(i);
        }
    }

    return positions;
}

console.log(findPositions("apple mango apple banana apple", "apple"));


// 28. Reverse Each Word

function reverseEachWord(sentence) {
    const words = sentence.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        result.push(words[i].split("").reverse().join(""));
    }

    return result.join(" ");
}

console.log(reverseEachWord("hello world"));


// 29. Smart Word Wrap

function wordWrap(sentence, limit) {
    const words = sentence.split(" ");
    let result = "";
    let line = "";

    for (let i = 0; i < words.length; i++) {
        if (line.length === 0) {
            line = words[i];
        } else if ((line + " " + words[i]).length <= limit) {
            line += " " + words[i];
        } else {
            result += line + "\n";
            line = words[i];
        }
    }

    return result + line;
}

console.log(wordWrap("I love learning JavaScript every day", 12));


// 30. Find Longest Word

function longestWord(sentence) {
    const words = sentence.split(" ");
    let longest = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    return longest;
}

console.log(longestWord("I love learning JavaScript"));


// 31. Censor Multiple Bad Words

function censorWords(sentence, badWords) {
    for (let i = 0; i < badWords.length; i++) {
        sentence = sentence.replaceAll(badWords[i], "***");
    }

    return sentence;
}

console.log(censorWords(
    "This is a bad and dumb example",
    ["bad", "dumb"]
));


// 32. Detect Repeated Characters

function repeatedCharacters(str) {
    let result = [];

    for (let i = 0; i < str.length; i++) {
        let count = 0;

        for (let j = 0; j < str.length; j++) {
            if (str.charAt(i) === str.charAt(j)) {
                count++;
            }
        }

        if (count > 1 && !result.includes(str.charAt(i))) {
            result.push(str.charAt(i));
        }
    }

    return result;
}

console.log(repeatedCharacters("programming"));


// 33. Compress Repeating Characters

function compressString(str) {
    let result = "";
    let count = 1;

    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i) === str.charAt(i + 1)) {
            count++;
        } else {
            result += str.charAt(i) + count;
            count = 1;
        }
    }

    return result;
}

console.log(compressString("aaabbbcc"));


// 34. Check Password Strength

function checkPassword(password) {
    let hasNumber = false;
    let hasUpper = false;
    let hasLower = false;

    for (let i = 0; i < password.length; i++) {
        let char = password.charAt(i);

        if (char >= "0" && char <= "9") {
            hasNumber = true;
        }

        if (char >= "A" && char <= "Z") {
            hasUpper = true;
        }

        if (char >= "a" && char <= "z") {
            hasLower = true;
        }
    }

    return password.length >= 8 && hasNumber && hasUpper && hasLower;
}

console.log(checkPassword("Hello123"));


// 35. Extract Hashtags

function extractHashtags(post) {
    const words = post.split(" ");
    let hashtags = [];

    for (let i = 0; i < words.length; i++) {
        if (words[i].charAt(0) === "#") {
            hashtags.push(words[i]);
        }
    }

    return hashtags;
}

console.log(extractHashtags("I love #JavaScript and #Coding"));


// 36. CamelCase Converter

function camelCase(sentence) {
    const words = sentence.toLowerCase().split(" ");
    let result = words[0];

    for (let i = 1; i < words.length; i++) {
        result += words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }

    return result;
}

console.log(camelCase("make this camel case"));


// 37. Parse CSV Line

function parseCSV(str) {
    return str.split(",");
}

console.log(parseCSV("name,age,email"));


// 38. Custom Split Without Using split()

function customSplit(str) {
    let result = [];
    let word = "";

    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i) === " ") {
            result.push(word);
            word = "";
        } else {
            word += str.charAt(i);
        }
    }

    result.push(word);

    return result;
}

console.log(customSplit("I love JavaScript"));


// 39. Format Phone Number

function formatPhone(number) {
    return "(" + number.slice(0, 3) + ") " +
        number.slice(3, 6) + "-" +
        number.slice(6);
}

console.log(formatPhone("1234567890"));


// 40. Detect Palindromes in Sentence

function findPalindromes(sentence) {
    const words = sentence.toLowerCase().split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        const reverse = words[i].split("").reverse().join("");

        if (words[i].length > 1 && words[i] === reverse) {
            if (!result.includes(words[i])) {
                result.push(words[i]);
            }
        }
    }

    return result;
}

console.log(findPalindromes("madam is at civic center"));
