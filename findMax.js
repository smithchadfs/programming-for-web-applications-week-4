// findMax function
const arr = [12, 3, 63, 6, 81, 9];
const findMax = (arr) => {
    let max = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    };
    return max;
}


    module.exports = findMax;


