// import { isEmpty, isEmail, isPhoneNumber } from "@/constants/validation-utils";

// export const validateStepOne = (formValues) => {
//   const errors = {};

//   if (isEmpty(formValues.email)) {
//     errors.email = "Email-ee oruulna uu";
//   } else if (!isEmail(formValues.email)) {
//     errors.email = "Email buruu baina";
//   }

//   if (isEmpty(formValues.phonenumber)) {
//     errors.phonenumber = "Utasnii dugaaraa oruulna uu";
//   } else if (!isPhoneNumber(formValues.phoneNumber)) {
//     errors.phonenumber = "Utasnii dugaar buruu baina";
//   }

//   if (isEmpty(formValues.password)) {
//     errors.password = "Nuuts ugee oruulna uu";
//   }

//   if (isEmpty(formValues.confirmPassword)) {
//     errors.confirmPassword = "Nuuts ugee davtaj oruulna uu";
//   } else if (formValues.password !== formValues.confirmPassword) {
//     errors.confirmPassword = "Nuuts ug taarahgui baina";
//   }

//   const isValid = Object.keys(errors).length === 0;
//   return { errors, isValid };
// };
