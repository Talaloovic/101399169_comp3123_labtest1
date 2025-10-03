
// Q1_lowerCaseWords.js

function lowerCaseWords(mixedArray) {
    return new Promise((resolve, reject) => {
        if (!Array.isArray(mixedArray)) {
            reject("❌ Input must be an array");
        } else {
            const filtered = mixedArray
                .filter(item => typeof item === "string")
                .map(word => word.toLowerCase());
            resolve(filtered);
        }
    });
}

// Example test
const mixedArray = ["PIZZA", 10, true, "ApPlE", "JavaScript", 34];

lowerCaseWords(mixedArray)
    .then(result => console.log("✅ Lowercase words:", result))
    .catch(err => console.error(err));
