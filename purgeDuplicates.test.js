// purgeDuplicates.test.js

// import function
const purgeDuplicates = require('./purgeDuplicates.js');

// tests
describe('purgeDuplicates', () => {
    test('removes duplicate strings and numbers', () => {
        expect(purgeDuplicates(['Bob', 3, 6, 'Bob', 9, 3])).toEqual(['Bob', 3, 6, 9]);
    });

    test('removes all duplicates from array of numbers', () => {
        expect(purgeDuplicates([1, 2, 3, 2, 4, 3, 5])).toEqual([1, 2, 3, 4, 5]);
    })

    test('returns same array when no duplicates exist', () => {
        expect(purgeDuplicates([3, 6, 9, 12, 15, 18])).toEqual([3, 6, 9, 12, 15, 18]);
    });

    test('returns empty array for empty input', () => {
        expect(purgeDuplicates([])).toEqual([]);
    });

    test('returns single element for array with one item', () => {
        expect(purgeDuplicates([9])).toEqual([9]);
    });

    test('handles array with all duplicates', () => {
        expect(purgeDuplicates(['a', 'a', 'a', 'a'])).toEqual(['a']);
    });
})