import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'mmbtu', pure: false })
export class MmbtuPipe implements PipeTransform {
  transform(value: number): string {
    return `${value.toLocaleString('en-US')} MMBtu`;
  }
}
