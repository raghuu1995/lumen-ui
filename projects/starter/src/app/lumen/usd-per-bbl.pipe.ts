import { Pipe, PipeTransform } from '@angular/core';

// T16-Ex1 Part B: format a USD/bbl value, e.g. 2.15 -> "$2.15/bbl", -0.6 -> "-$0.60/bbl",
// null or undefined -> "–". Keep it pure.
@Pipe({ name: 'usdPerBbl' })
export class UsdPerBblPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return 'TODO';
  }
}
