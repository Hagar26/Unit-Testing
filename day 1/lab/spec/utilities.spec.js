const { 
    random, capitalizeTextFirstChar, countVowels,timeConversion, stringReverse, deepClone, removeDuplicates,removePropertyFromObject } = require('../src/utilities');

describe('Utilities Functions - Full Coverage', () => {

    describe('random()', () => {
        it('should return a number', () => {
            expect(typeof random(1, 5)).toBe('number');
        });
        it('should return a number >= 5 and <= 7 when passing 5,7', () => {
            const res = random(5, 7);
            expect(res).toBeGreaterThanOrEqual(5);
            expect(res).toBeLessThanOrEqual(7);
        });
        it('should return NaN if only one argument is passed', () => {
            expect(random(3)).toBeNaN();
        });
    });

    describe('removeDuplicates()', () => {
        it('should return an array', () => {
            expect(Array.isArray(removeDuplicates([1, 2]))).toBe(true);
        });
        it('should return correct length', () => {
            expect(removeDuplicates([1, 2, 2, 3]).length).toBe(3);
        });
        it('should have unique elements', () => {
            expect(removeDuplicates([1, 1, 1])).toEqual([1]);
        });
    });

    describe('timeConversion()', () => {
        it('should return a string', () => {
            expect(typeof timeConversion("12:00:00AM")).toBe('string');
        });
        it('should return a string without AM or PM', () => {
            const res = timeConversion("07:45:54PM");
            expect(res).not.toMatch(/AM|PM/);
        });
        it('should convert 12:00:00AM to 00:00:00', () => {
            expect(timeConversion("12:00:00AM")).toBe("00:00:00");
        });
    });

    describe('capitalizeTextFirstChar()', () => {
        it('should return a string', () => {
            expect(typeof capitalizeTextFirstChar("hagar")).toBe('string');
        });
        it('should capitalize "hagar ali" to "Hagar Ali"', () => {
            expect(capitalizeTextFirstChar("hagar ali")).toBe("Hagar Ali");
        });
        it('should throw error if parameter is not a string', () => {
            expect(() => capitalizeTextFirstChar(123)).toThrow();
        });
    });

    describe('stringReverse()', () => {
        it('should return a string', () => {
            expect(typeof stringReverse("Ali")).toBe('string');
        });
        it('should return reversed string', () => {
            expect(stringReverse("Ali")).toBe("ilA");
        });
        it('should return same number of characters', () => {
            const str = "Hello";
            expect(stringReverse(str).length).toBe(str.length);
        });
    });

    describe('countVowels()', () => {
        it('should return count <= input length', () => {
            const str = "apple";
            expect(countVowels(str)).toBeLessThanOrEqual(str.length);
        });
        it('should compute correctly ignoring case (AE)', () => {
            expect(countVowels("AE")).toBe(2);
        });
        it('should throw error if parameter is not a string', () => {
            expect(() => countVowels(123)).toThrow();
        });
    });

    describe('deepClone()', () => {
        const obj = { a: 1, b: { c: 2 } };
        it('should return type object', () => {
            expect(typeof deepClone(obj)).toBe('object');
        });
        it('should have the same structure', () => {
            expect(deepClone(obj)).toEqual(obj);
        });
        it('should not affect original when modifying clone', () => {
            const clone = deepClone(obj);
            clone.b.c = 5;
            expect(obj.b.c).toBe(2);
        });
    });
});