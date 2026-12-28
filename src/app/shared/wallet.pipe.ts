import { Pipe, type PipeTransform } from '@angular/core';

/** 4798811485900948 → 4798 8114 8590 0948 */
@Pipe({ name: 'wallet' })
export class WalletPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    return (value ?? '').replace(/(.{4})(?=.)/g, '$1 ');
  }
}
