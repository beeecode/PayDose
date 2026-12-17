// Checks and hides email addresses and phone numbers.

export function isEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Accepts 803 123 4567, 0803 123 4567 and +234 803 123 4567.
export function isMobileNumber(phone: string) {
  const hasLetters = /[a-z]/i.test(phone);
  const digits = phone.replace(/\D/g, '');
  return !hasLetters && /^(234)?0?[789][01]\d{8}$/.test(digits);
}

// Shows only the last digits: +234 ••• ••• 1234
export function hidePhone(phone: string) {
  return `+234 ••• ••• ${phone.slice(-4)}`;
}

// Shows only the first letter and the end: t•••@example.com
export function hideEmail(email: string) {
  return `${email[0]}•••${email.slice(email.indexOf('@'))}`;
}
