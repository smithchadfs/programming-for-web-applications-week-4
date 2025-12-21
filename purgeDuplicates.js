// purgeDuplicates.js
const arr = ['Bob', 3, 6, 'Bob', 9, 3];
const purgeDuplicates = (arr) => {
    let purge = [];
    for (let i = 0; i < arr.length; i++) {
        if (!purge.includes(arr[i])) {
            purge.push(arr[i]);
        }
    }
    return purge;
}

module.exports = purgeDuplicates;