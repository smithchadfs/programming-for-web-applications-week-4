// sumOfArray.test.js

// Import function
const sumOfArray = require('./sumOfArray.js');

// tests
describe('sumOfArray', () => {
    test('returns sum of positive numbers', () => {
        expect(sumOfArray([3, 6, 9, 12, 15, 18])).toBe(63);
    });

    test('reutrns sum of negative numbers', () => {
        expect(sumOfArray([-5, -10, -15])).toBe(-30);
    });

    test('returns 0 for empty array', () => {
        expect(sumOfArray([])).toBe(0);
    });

    test('returns correct sum with mixed positive and negative', () => {
        expect(sumOfArray([10, -5, 20, -10])).toBe(15);
    });
});