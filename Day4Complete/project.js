// 💥 MINI PROJECT (Day 4) — “Indian Weather Advisor” 🌦️

// Make a function:

// getAdvice(weather)

// If:

// “sunny” → “Ghar mat beth, bahar ghoom le 😎”

// “rainy” → “Chata leke jaa bhai ☔”

// “cold” → “Sweater pehen lo baba 🧥”

// anything else → “Aise weather ka kya karo ab? 😭”

// Call function with:
// sunny, rainy, cold, stormy
function getAdvice(weather) {
    switch(weather) {
        case "sunny":
            return "Ghar mat beth, bahar ghoom le 😎";
        case "rainy":
            return "Chata leke jaa bhai ☔";
        case "cold":
            return "Sweater pehen lo baba 🧥";
        default:
            return "Aise weather ka kya karo ab? 😭";
    }
}

console.log(getAdvice("sunny"));  // Ghar mat beth, bahar ghoom le 😎
console.log(getAdvice("rainy"));  // Chata leke jaa bhai ☔
console.log(getAdvice("cold"));   // Sweater pehen lo baba 🧥
console.log(getAdvice("stormy")); // Aise weather ka kya karo ab? 😭