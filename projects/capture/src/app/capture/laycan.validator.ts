import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * T17-Ex1 · STEP 2 · Laycan rule (a validator on the FormGroup, not on one control).
 * Read laycanStart and laycanEnd (ISO dates, e.g. "2027-03-10") from the group and return:
 *   { laycanOrder: true }    when start is not before end
 *   { laycanTooLong: true }  when the window is longer than 30 days
 *   null                     when it is fine, or while either date is empty
 * Compare dates, not strings.
 */
export const laycanValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  return null; // TODO STEP 2
};

/** T17-Ex1 · STEP 3 · A FormArray validator: at least `min` pricing legs → else { minLegs: true }. */
export function minLegs(min: number): ValidatorFn {
  return (array: AbstractControl): ValidationErrors | null => null; // TODO STEP 3
}
