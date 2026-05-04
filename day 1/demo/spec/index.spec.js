const { sum, createArray } = require("../src");

//grouping test cases (suite)
describe("sum function:", () => {
  //test cases (spec)
  it("should return 5 when passing 2,3", () => {
    // expect( actual value ).matcher ( expected value )
    let result=sum(2,3)
    expect(result ).toBe (5)
  });
  it("should return -4 when passing -2,-2", () => {
    expect(sum(-2,-2)).toBe(-4)
  });
  it("should throw error when passing 'xx',2", () => {
    expect(function(){ sum('xx',2) }).toThrow()
  });
});

describe('createArray function:', () => {
    it('should return array type', () => {
        expect(typeof createArray(2)).toBe("object")
        expect(createArray(2)).toBeInstanceOf(Array)
        expect( Array.isArray( createArray(2))).toBe(true)
    });
    it('should return array with the length provided', () => {
        expect(createArray(3).length).toBe(3)
        expect(createArray(3)).toHaveSize(3)
    });
    it('should return array [0,1,2] when passing 3', () => {
        expect(createArray(3)).toEqual([0,1,2])
    });
    it('should return not include the length input', () => {
        expect(createArray(4)).not.toContain(4)
    });
});
