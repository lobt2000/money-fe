import type { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const DIGITS_16 = /^\d{16}$/;

/** 16 digits, with or without spaces and dashes between them. */
export const digits16: ValidatorFn = ({ value }) =>
  !value || DIGITS_16.test(onlyDigits(value)) ? null : { digits16: true };

export const onlyDigits = (value: string): string => value.replace(/[\s-]/g, '');

export const money: ValidatorFn = ({ value }) => {
  if (value === null || value === '') return null;
  if (!(value > 0)) return { positive: true };
  return Number(Number(value).toFixed(2)) === Number(value) ? null : { cents: true };
};

export const atMost =
  (limit: () => number): ValidatorFn =>
  ({ value }) =>
    value > limit() ? { atMost: true } : null;

/** Group validator. Marks `confirmPassword` itself, so that its field shows the error. */
export function samePasswords(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password');
  const confirm = group.get('confirmPassword');
  if (!password || !confirm) return null;

  const { mismatch, ...others } = confirm.errors ?? {};
  const differs = confirm.value !== '' && password.value !== confirm.value;
  if (differs !== Boolean(mismatch)) {
    const errors = differs ? { ...others, mismatch: true } : others;
    confirm.setErrors(Object.keys(errors).length > 0 ? errors : null, { emitEvent: false });
  }
  return differs ? { mismatch: true } : null;
}

export function errorText(control: AbstractControl): string {
  const errors = control.errors ?? {};
  if (errors['required']) return 'This field is required';
  if (errors['email']) return 'Enter a valid email';
  if (errors['minlength']) return `Use at least ${errors['minlength'].requiredLength} characters`;
  if (errors['maxlength']) return `Use at most ${errors['maxlength'].requiredLength} characters`;
  if (errors['mismatch']) return 'The passwords do not match';
  if (errors['digits16']) return 'Enter 16 digits';
  if (errors['positive']) return 'Enter an amount above zero';
  if (errors['cents']) return 'Use at most two decimal places';
  if (errors['max']) return `The limit is ${errors['max'].max}`;
  if (errors['atMost']) return 'This is more than your balance';
  return '';
}
