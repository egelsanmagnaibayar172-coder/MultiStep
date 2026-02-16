export const isEmpty = (value) => {
  return value === undefined || value === null || value.trim() === "";
};

export const isEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isPhoneNumber = (phonenumber) => /^\d{8}$/.test(phonenumber);
