
// Q2_callbacks.js

function resolvedPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("✅ Resolved: Success after 500ms!");
        }, 500);
    });
}

function rejectedPromise() {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject("❌ Rejected: Error after 500ms!");
        }, 500);
    });
}

// Run both promises
resolvedPromise()
    .then(msg => console.log(msg))
    .catch(err => console.error(err));

rejectedPromise()
    .then(msg => console.log(msg))
    .catch(err => console.error(err));
