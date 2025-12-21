// findMax.test.js

// import function
const findMax = require('./findMax.js');

// tests
describe('findMax', () => {
    test('returns max from positive numbers', () => {
        expect(findMax([12, 3, 63, 6, 81, 9])).toBe(81);
    });

    test('reutrns max from negative numbers', () => {
        expect(findMax([-5, -10, -15, -3, -78])).toBe(-3);
    });

    test('returns max from mixed positive and negative', () => {
        expect(findMax([3, -18, 36, -81, 6])).toBe(36);
    });

    test('returns the number when array has one element', () => {
        expect(findMax([63])).toBe(63);
    });

    test('handles array with duplicate max values', () => {
        expect(findMax([9, 12, 6, 12, 3])).toBe(12);
    });

    test('returns max when it is the first element', () => {
        expect(findMax([300, 60, 90, 30])).toBe(300);
    })

    test('returns max when it is the last element', () => {
        expect(findMax([9, 36, 3, 600])).toBe(600);
    });
});