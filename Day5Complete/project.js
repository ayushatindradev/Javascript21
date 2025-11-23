// Mini Project (Day 5) — “Password Strength Checker”

// Using loops, count:

// digits

// lowercase letters

// uppercase letters

// special characters

// Output:

// “Weak password 😭”

// “Medium password 🙂”

// “Strong password 🔥🔥🔥”

function checkPasswordStrength(password) {
    let digitCount = 0;
    let lowerCount = 0;
    let upperCount = 0;
    let specialCount = 0;

    for (let char of password) {
        if (char >= '0' && char <= '9') {
            digitCount++;
        } else if (char >= 'a' && char <= 'z') {
            lowerCount++;
        } else if (char >= 'A' && char <= 'Z') {
            upperCount++;
        } else {
            specialCount++;
        }
    }

    const criteriaMet = [digitCount > 0, lowerCount > 0, upperCount > 0, specialCount > 0].filter(Boolean).length;

    if (criteriaMet === 4 && password.length >= 8) {
        return "Strong password 🔥🔥🔥";
    } else if (criteriaMet >= 2) {
        return "Medium password 🙂";
    } else {
        return "Weak password 😭";
    }
}

// Example usage–––
console.log(checkPasswordStrength("abc"));              // Weak password 😭
console.log(checkPasswordStrength("abc123"));           // Medium password 🙂
console.log(checkPasswordStrength("Abc123!@#"));       // Strong password 🔥 🔥🔥