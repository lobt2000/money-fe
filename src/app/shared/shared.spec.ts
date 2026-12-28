import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { groupByDay } from './day';
import { DayPipe } from './day.pipe';
import { atMost, digits16, money, samePasswords } from './validators';
import { WalletPipe } from './wallet.pipe';

describe('WalletPipe', () => {
  it('groups digits by four without a trailing space', () => {
    expect(new WalletPipe().transform('4798811485900948')).toBe('4798 8114 8590 0948');
    expect(new WalletPipe().transform(undefined)).toBe('');
  });
});

describe('DayPipe', () => {
  it('names the recent days', () => {
    const pipe = TestBed.runInInjectionContext(() => new DayPipe());
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    expect(pipe.transform(new Date())).toBe('Today');
    expect(pipe.transform(yesterday)).toBe('Yesterday');
    expect(pipe.transform(new Date(2024, 8, 10))).toBe('10 September 2024');
  });
});

describe('groupByDay', () => {
  it('uses local calendar days and keeps the order', () => {
    const at = (day: number, hour: number) => new Date(2024, 0, day, hour).toISOString();
    const days = groupByDay([at(2, 23), at(2, 0), at(1, 23)], (date) => date);
    expect(days.map((day) => day.items.length)).toEqual([2, 1]);
  });
});

describe('validators', () => {
  it('accept 16 digits with spaces or dashes', () => {
    expect(digits16(new FormControl('4798 8114-8590 0948'))).toBeNull();
    expect(digits16(new FormControl('479881148590094'))).not.toBeNull();
    expect(digits16(new FormControl('479881148590094a'))).not.toBeNull();
  });

  it('accept positive amounts in whole cents', () => {
    for (const amount of [0.01, 0.07, 1.1, 1000]) expect(money(new FormControl(amount))).toBeNull();
    for (const amount of [0, -1, 0.001]) expect(money(new FormControl(amount))).not.toBeNull();
  });

  it('compare with the current limit', () => {
    let limit = 10;
    const validator = atMost(() => limit);
    expect(validator(new FormControl(11))).not.toBeNull();
    limit = 11;
    expect(validator(new FormControl(11))).toBeNull();
  });

  it('notice a mismatch whichever password field changes last', () => {
    const form = new FormGroup(
      { password: new FormControl('one'), confirmPassword: new FormControl('one', Validators.required) },
      { validators: samePasswords },
    );
    expect(form.valid).toBe(true);
    form.controls.password.setValue('two');
    expect(form.valid).toBe(false);
    expect(form.controls.confirmPassword.hasError('mismatch')).toBe(true);
    form.controls.password.setValue('one');
    expect(form.valid).toBe(true);
  });
});
