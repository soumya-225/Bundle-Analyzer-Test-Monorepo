import { format } from 'date-fns';

export function formatGreeting(name: string): string {
  const today = format(new Date(), 'yyyy-MM-dd');
  return `Hello, ${name}! Today is ${today}.`;
}

export function computeTotal(items: number[]): number {
  return items.reduce((sum, value) => sum + value, 0);
}
