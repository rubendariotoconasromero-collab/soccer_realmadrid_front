import { FormControl } from '@angular/forms';
import { fullName } from './person-name';
import { digitsOnly, PHONE_PATTERN, phoneValidator } from './phone';

describe('Shared name and phone helpers', () => {
  it('joins names and surnames without extra spaces', () => {
    expect(fullName('Maria', 'Fernandez')).toBe('Maria Fernandez');
    expect(fullName('  Maria   Fernanda ', ' Perez  Lopez ')).toBe('Maria Fernanda Perez Lopez');
    expect(fullName('Administrador', '')).toBe('Administrador');
    expect(fullName('', '')).toBe('');
  });

  it('keeps only digits and validates 7 to 15 digits', () => {
    expect(digitsOnly('abc+591 (70) 123456')).toBe('59170123456');
    expect(digitsOnly('12345678901234567890')).toBe('123456789012345');
    expect(PHONE_PATTERN.test('70123456')).toBeTrue();
    expect(PHONE_PATTERN.test('12345')).toBeFalse();
    expect(PHONE_PATTERN.test('+591 70123456')).toBeFalse();
    expect(phoneValidator(new FormControl(''))).toBeNull();
    expect(phoneValidator(new FormControl('70123456'))).toBeNull();
    expect(phoneValidator(new FormControl('12345'))).toEqual({ phone: true });
  });
});
