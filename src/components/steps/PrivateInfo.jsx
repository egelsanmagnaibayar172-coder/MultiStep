"use client";

import { motion } from "framer-motion";
import { animationVariant } from "@/constants/animation-variant";
import { validateStepTwo } from "@/utils/validators";

export default function PrivateInfo({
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
    const { errors, isValid } = validateStepTwo(formValues);
    setFormErrors(errors);
    if (isValid) handleClick();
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
      <div className="w-screen h-screen flex items-center  justify-center  bg-blue-50">
        <div className="bg-white w-[480px] h-[655px] flex flex-col items-center p-6 shadow-lg rounded-lg">
          {/* Header */}
          <div className="flex flex-col  gap-2 mb-6 w-[416px]">
            <img
              src="/48cbcd1fb0c85cb83db9b8c1218a4675117f8e3f.png"
              alt="logo"
              className="w-16 h-16"
            />
            <h1 className="text-2xl font-semibold">Join Us! 😎</h1>
            <h6 className="text-gray-500 w-[416px] h-[22px] text-lg  ">
              Please provide all current information accurately.
            </h6>
          </div>

          {/* First Name */}
          <div className=" w-[416px] h-[44px] flex flex-col gap-2">
            <p className="text-sm">First Name*</p>
            <input
              type="text"
              name="firstName"
              placeholder="Your first name"
              value={formValues.firstName || ""}
              onChange={handleChange}
              className="w-full border-[#CBD5E1]  border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.firstName && (
              <p className="text-red-500 text-sm">{formErrors.firstName}</p>
            )}
          </div>

          {/* Last Name */}
          <div className="w-[416px] h-[44px]  mt-17 flex flex-col gap-2">
            <p className="text-sm">Last Name*</p>
            <input
              type="text"
              name="lastName"
              placeholder="Your last name"
              value={formValues.lastName || ""}
              onChange={handleChange}
              className="w-full border-[#CBD5E1]  border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.lastName && (
              <p className="text-red-500 text-sm">{formErrors.lastName}</p>
            )}
          </div>

          {/* Username */}
          <div className="w-[416px] h-[44px] mt-17 flex flex-col gap-2">
            <p className="text-sm">Username*</p>
            <input
              type="text"
              name="userName"
              placeholder="Your username"
              value={formValues.userName || ""}
              onChange={handleChange}
              className="w-full border-[#CBD5E1]  border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formErrors.userName && (
              <p className="text-red-500 text-sm">{formErrors.userName}</p>
            )}
          </div>

          {/* Buttons */}

          <div className="mt-20 flex  gap-4  px-8">
            <button
              onClick={handleSubmit}
              className="mt-9  bg-black text-white w-[416px] h-[44px]  rounded hover:bg-gray-500 transition"
            >
              Continue 1/3
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
