import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'relativeTimestamp',
  standalone: true,
})
export class RelativeTimestampPipe implements PipeTransform {
  private readonly dayNames = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  private readonly monthNames = [
    'janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin',
    'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'
  ];

  transform(value: string | Date | null | undefined): string {
    if (!value) return '';

    const date = typeof value === 'string' ? new Date(value) : value;
    const now = new Date();

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const diffDays = Math.round((startOfToday.getTime() - startOfDate.getTime()) / 86400000);

    const time = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    if (diffDays === 0) return time;
    if (diffDays === 1) return 'Hier';
    if (diffDays > 1 && diffDays < 7) return this.capitalize(this.dayNames[date.getDay()]);

    const day = date.getDate();
    const month = this.monthNames[date.getMonth()];
    if (date.getFullYear() === now.getFullYear()) return `${day} ${month}`;
    return `${day} ${month} ${date.getFullYear()}`;
  }

  private capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}