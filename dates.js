// Datat mbahen si tekst "VVVV-MM-DD", prandaj krahasohen me < dhe >.
export function day(plus) {
  const date = new Date();
  date.setDate(date.getDate() + plus);
  return date.toLocaleDateString('en-CA');
}

export const showDate = (text) => text.split('-').reverse().join('.');
