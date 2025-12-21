// reverseString.test.js

// import function
const reverseString = require('./reverseString.js');

// tests
describe('reverseString', () =>{
    test('reverses a simple word', () => {
        expect(reverseString('hello')).toBe('olleh');
    });

    test('reverses a sentence with spaces', () => {
        expect(reverseString('I love coding')).toBe('gnidoc evol I');
    });

    test('reverses a single character', () => {
        expect(reverseString('c')).toBe('c');
    });

    test('reverses a string with numbers', () => {
        expect(reverseString('abc123')).toBe('321cba');
    });

    test('reverses string with special characters and numbers', () => {
        expect(reverseString('Saints#1')).toBe('1#stniaS');
    });
});