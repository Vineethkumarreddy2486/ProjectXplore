import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'datePipe',
  standalone:true
})
export class DatePipePipe implements PipeTransform {

  transform(value: string):string {
    if(!value) return '';
    return value.split('T')[0]    // Converts "2025-08-29T00:00:00Z" → "2025-08-29"
  }

}
