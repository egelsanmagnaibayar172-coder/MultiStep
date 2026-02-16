// src/components/steps/ContactInfo.jsx
"use client";

import { motion } from "framer-motion";
import { animationVariant } from "@/constants/animation-variant";

export default function ContactInfo({
  formValues,
  setFormValues,
  formErrors,
  setFormErrors,
  handleClick,
  handlePrev,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = () => {
    const errors = {};

    if (!formValues.email) {
      errors.email = " Мэйл хаягаа оруулна уу";
    } else if (!/\S+@\S+\.\S+/.test(formValues.email)) {
      errors.email = "Зөв мэйл хаяг оруулна уу";
    }

    if (!formValues.phoneNumber) {
      errors.phoneNumber = "Утасны дугаараа оруулна уу.";
    } else if (!/^\d{8}$/.test(formValues.phoneNumber)) {
      errors.phoneNumber = "Утасны дугаар 8 оронтой байх ёстой";
    }

    if (!formValues.password) {
      errors.password = "Нууц үгээ оруулна уу";
    } else if (formValues.password.length < 6) {
      errors.password = "6 оронтой тоо оруулна уу";
    }

    if (!formValues.confirmPassword) {
      errors.confirmPassword = "Нууц үгээ давтаж оруулна уу";
    } else if (formValues.password !== formValues.confirmPassword) {
      errors.confirmPassword = "Таны оруулсан нууц үг таарахгүй байна";
    }

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      handleClick();
    }
  };

  return (
    <motion.div
      initial="enter"
      animate="active"
      exit="exit"
      variants={animationVariant}
      transition={{ duration: 0.5 }}
      className="flex justify-center"
    >
      <div className="w-screen h-screen flex items-center justify-center  bg-blue-50">
        <div className="bg-white w-[480px]  flex flex-col items-center h-[655px] p-6">
          <div className="w-[416px] h-[129px] flex flex-col justify-center gap-2 ">
            <img
              src="48cbcd1fb0c85cb83db9b8c1218a4675117f8e3f (1).png"
              alt="logo"
              className="w-[60px] h-[60px]"
            />
            <h1 className="text-2xl font-semibold">Join Us! 😎</h1>
            <h6 className="text-lg text-[#8E8E8E] mt-1  w-[416px] h-[22px] ">
              Please provide all current information accurately.
            </h6>
          </div>

          <div className="mt-6 w-full">
            <label className="text-sm">Email*</label>
            <input
              type="text"
              name="email"
              value={formValues.email}
              onChange={handleChange}
              className="w-full border-[#CBD5E1]  w-[416px] h-[44px] border p-3 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.email && (
              <p className="text-red-500 text-sm">{formErrors.email}</p>
            )}
          </div>

          <div className="mt-1 w-full">
            <label className="text-sm">Phone Number*</label>
            <input
              type="text"
              name="phoneNumber"
              value={formValues.phoneNumber}
              onChange={handleChange}
              className="w-full border-[#CBD5E1]  w-[416px] h-[44px] border p-3 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.phoneNumber && (
              <p className="text-red-500 text-sm">{formErrors.phoneNumber}</p>
            )}
          </div>

          <div className="mt-1 w-full">
            <label className="text-sm">Password*</label>
            <input
              type="password"
              name="password"
              value={formValues.password}
              onChange={handleChange}
              className="w-full border-[#CBD5E1]  w-[416px] h-[44px] border p-3 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.password && (
              <p className="text-red-500 text-sm">{formErrors.password}</p>
            )}
          </div>

          <div className="mt-1 w-full">
            <label className="text-sm">Confirm Password*</label>
            <input
              type="password"
              name="confirmPassword"
              value={formValues.confirmPassword}
              onChange={handleChange}
              className="w-full  border-[#CBD5E1] w-[416px] h-[44px] border p-3 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.confirmPassword && (
              <p className="text-red-500 text-sm">
                {formErrors.confirmPassword}
              </p>
            )}
          </div>

          <div className="mt-12 flex gap-4  px-8">
            <button
              onClick={handlePrev}
              className="w-[128px]  border-1 border-[#CBD5E1]  rounded  transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="w-[280px] h-[44px] bg-black text-white rounded  transition-colors"
            >
              Continue 2/3
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
