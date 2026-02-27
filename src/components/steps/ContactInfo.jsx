"use client";

import { motion } from "framer-motion";
import { animationVariant } from "@/constants/animation-variant";
import { useEffect } from "react";

export default function ContactInfo({
  formValues,
  setFormValues,
  formErrors,
  setFormErrors,
  handleClick,
  handlePrev,
}) {
  useEffect(() => {
    const savedData = localStorage.getItem("ContactInfo");
    if (savedData) {
      setFormValues(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("ContactInfo", JSON.stringify(formValues));
  }, [formValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValues = {
      ...formValues,
      [name]: value,
    };

    setFormValues(updatedValues);

    setFormErrors({
      ...formErrors,
      [name]: "",
    });
  };

  const handleSubmit = () => {
    const errors = {};

    if (!formValues.email?.trim()) {
      errors.email = "Мэйл хаягаа оруулна уу";
    } else if (!/\S+@\S+\.\S+/.test(formValues.email.trim())) {
      errors.email = "Зөв мэйл хаяг оруулна уу";
    }

    if (!formValues.phoneNumber?.trim()) {
      errors.phoneNumber = "Утасны дугаараа оруулна уу";
    } else if (!/^\d{8}$/.test(formValues.phoneNumber.trim())) {
      errors.phoneNumber = "Утасны дугаар 8 оронтой байх ёстой";
    }

    if (!formValues.password) {
      errors.password = "Нууц үгээ оруулна уу";
    } else if (formValues.password.length < 6) {
      errors.password = "Нууц үг хамгийн багадаа 6 тэмдэгт байна";
    }

    if (!formValues.confirmPassword) {
      errors.confirmPassword = "Нууц үгээ давтаж оруулна уу";
    } else if (formValues.password !== formValues.confirmPassword) {
      errors.confirmPassword = "Нууц үг таарахгүй байна";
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
      <div className="w-screen h-screen flex items-center justify-center bg-blue-50">
        <div className="bg-white w-[480px] flex flex-col items-center h-[655px] p-6">
          <div className="w-[416px] flex flex-col gap-2">
            <img
              src="48cbcd1fb0c85cb83db9b8c1218a4675117f8e3f (1).png"
              alt="logo"
              className="w-[60px] h-[60px]"
            />
            <h1 className="text-2xl font-semibold">Join Us! 😎</h1>
            <p className="text-sm text-[#8E8E8E]">
              Please provide all current information accurately.
            </p>
          </div>

          {/* EMAIL */}
          <div className="mt-6 w-full">
            <label className="text-sm">Email*</label>
            <input
              type="email"
              name="email"
              value={formValues.email || ""}
              onChange={handleChange}
              className="w-full h-[44px] border border-[#CBD5E1] p-3 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.email && (
              <p className="text-red-500 text-sm">{formErrors.email}</p>
            )}
          </div>

          {/* PHONE */}
          <div className="mt-2 w-full">
            <label className="text-sm">Phone Number*</label>
            <input
              type="text"
              name="phoneNumber"
              value={formValues.phoneNumber || ""}
              onChange={handleChange}
              className="w-full h-[44px] border border-[#CBD5E1] p-3 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.phoneNumber && (
              <p className="text-red-500 text-sm">{formErrors.phoneNumber}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="mt-2 w-full">
            <label className="text-sm">Password*</label>
            <input
              type="password"
              name="password"
              value={formValues.password || ""}
              onChange={handleChange}
              className="w-full h-[44px] border border-[#CBD5E1] p-3 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.password && (
              <p className="text-red-500 text-sm">{formErrors.password}</p>
            )}
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="mt-2 w-full">
            <label className="text-sm">Confirm Password*</label>
            <input
              type="password"
              name="confirmPassword"
              value={formValues.confirmPassword || ""}
              onChange={handleChange}
              className="w-full h-[44px] border border-[#CBD5E1] p-3 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.confirmPassword && (
              <p className="text-red-500 text-sm">
                {formErrors.confirmPassword}
              </p>
            )}
          </div>

          <div className="mt-10 flex gap-4">
            <button
              onClick={handlePrev}
              className="w-[128px] h-[44px] border border-[#CBD5E1] rounded"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="w-[280px] h-[44px] bg-black text-white rounded"
            >
              Continue 2/3
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
