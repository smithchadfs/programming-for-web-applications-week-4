// sumOfArray function
const arr = [3, 6, 9, 12, 15, 18];
const sumOfArray = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    } return sum;
}

console.log(sumOfArray(arr));

// sumOfArray test
test('Test for function: sumOfArray(arr)', () => {
    describe('sumOfArray', () => {
        test('returns the sum of positive numbers', () => {
            const arr = [3, 6, 9, 12, 15, 18];
            const result = sumOfArray(arr);
            expect(result).toBe(63);
        });
    })
})