import { AbstractControl, ValidationErrors } from '@angular/forms';

export const PHONE_PATTERN = /^\d{7,15}$/;
export const PHONE_ERROR = 'Solo numeros, entre 7 y 15 digitos.';

export function digitsOnly(value: unknown): string {
  return String(value ?? '').replace(/\D+/g, '').slice(0, 15);
}

export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === undefined || value === '') return null;
  return PHONE_PATTERN.test(String(value)) ? null : { phone: true };
}
