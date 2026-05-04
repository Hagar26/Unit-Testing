const Employee = require('../src/Employee');

describe('Employee Class Tests', () => {
    let emp;

    beforeEach(() => {
        emp = new Employee('Hagar', 23, 3);
    });

    it('should set the correct name, age, and yearsOfExp', () => {
        expect(emp.name).toBe('Hagar');
        expect(emp.age).toBe(23);
        expect(emp.yearsOfExp).toBe(3);
    });

    describe('calculateSalary()', () => {
        it('should return 5000 if 0 < yearsOfExp <= 5', () => {
            emp.yearsOfExp = 3;
            expect(emp.calculateSalary()).toBe(5000);
            
            emp.yearsOfExp = 5; 
            expect(emp.calculateSalary()).toBe(5000);
        });

        it('should return 9000 if yearsOfExp > 5', () => {
            emp.yearsOfExp = 6;
            expect(emp.calculateSalary()).toBe(9000);
        });
    });

    it('should set skills correctly and return the skills array', () => {
        const skills = ['JavaScript', 'React', 'Node.js'];
        const result = emp.setSkills(...skills);
        
        expect(emp.skills).toEqual(skills);
        expect(result).toEqual(skills);
        expect(Array.isArray(result)).toBe(true); 
    });

    describe('requestTimeOff()', () => {
        let hrSystemSpy;

        beforeEach(() => {
            hrSystemSpy = jasmine.createSpyObj('hrSystem', ['validateDays', 'submitRequest']);
        });

        it('should submit request successfully if days are valid', () => {
            hrSystemSpy.validateDays.and.returnValue(true);
            const result = emp.requestTimeOff(5, hrSystemSpy);
            expect(hrSystemSpy.validateDays).toHaveBeenCalledWith(5);
            expect(hrSystemSpy.submitRequest).toHaveBeenCalledWith('Hagar', 5);
            expect(result).toBe('Time off request submitted successfully');
        });

        it('should deny request if days are invalid', () => {
            hrSystemSpy.validateDays.and.returnValue(false);
            const result = emp.requestTimeOff(10, hrSystemSpy);
            expect(hrSystemSpy.validateDays).toHaveBeenCalledWith(10);
            expect(hrSystemSpy.submitRequest).not.toHaveBeenCalled(); // تأكدي إنه مبعتش الطلب
            expect(result).toBe("Time off request denied: invalid number of days.");
        });
    });
});