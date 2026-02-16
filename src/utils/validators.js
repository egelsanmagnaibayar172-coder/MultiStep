// src/utils/validators.js
import { isEmpty, isEmail, isPhoneNumber } from "@/constants/validation-utils";

export const validateStepOne = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.email)) {
    errors.email = "Email ээ оруулна уу";
  } else if (!isEmail(formValues.email)) {
    errors.email = "Email буруу байна";
  }

  if (isEmpty(formValues.phoneNumber)) {
    errors.phoneNumber = "Утасны дугаараа оруулна уу";
  } else if (!isPhoneNumber(formValues.phoneNumber)) {
    errors.phoneNumber = "Утасны дугаар буруу байна";
  }

  if (isEmpty(formValues.password)) {
    errors.password = "Нууц үгээ оруулна уу";
  }

  if (isEmpty(formValues.confirmPassword)) {
    errors.confirmPassword = "Нууц үгээ давтан оруулна уу";
  } else if (formValues.password !== formValues.confirmPassword) {
    errors.confirmPassword = "Нууц үг таарахгүй байна";
  }

  const isValid = Object.keys(errors).length === 0;
  return { errors, isValid };
};

export const validateStepTwo = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.firstName)) {
    errors.firstName = "Нэрээ оруулна уу";
  }
  if (isEmpty(formValues.lastName)) {
    errors.lastName = "Овгоо оруулна уу";
  }
  if (isEmpty(formValues.userName)) {
    errors.userName = "Хэрэглэгчийн нэрээ оруулна уу";
  }

  const isValid = Object.keys(errors).length === 0;
  return { errors, isValid };
};

export const validateStepThree = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.birthday)) {
    errors.birthday = "Төрсөн өдрөө оруулна уу";
  }

  if (!formValues.profile) {
    errors.profile = "Profile зураг оруулна уу";
  }

  const isValid = Object.keys(errors).length === 0;
  return { errors, isValid };
};

export const validateStepFour = () => {
  return { errors: {}, isValid: true };
};
