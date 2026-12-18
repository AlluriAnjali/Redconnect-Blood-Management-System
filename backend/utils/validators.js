export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());

export const isValidPhone = (phone) =>
  /^\+?[0-9\s-]{10,15}$/.test(String(phone).trim());

export const isValidPassword = (password) => String(password).length >= 6;
