"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { animationVariant } from "@/constants/animation-variant";

export default function ProfileImage({
  formValues,
  setFormValues,
  handleClick,
  handlePrev,
}) {
  const [preview, setPreview] = useState(null);

  // ✅ Error object
  const [error, setError] = useState({});

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      setError((prev) => ({
        ...prev,
        profile: "Зураг оруулна уу",
      }));
      return;
    }

    setPreview(URL.createObjectURL(file));
    setFormValues({ ...formValues, profile: file });

    // зураг оруулсан бол error арилгана
    setError((prev) => ({ ...prev, profile: "" }));
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });

    // өдөр сонгосон бол error арилгана
    setError((prev) => ({ ...prev, birthday: "" }));
  };

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);

    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }

    return age;
  };

  const handleSubmit = () => {
    let newErrors = {};

    // ✅ Profile зураг шалгах
    if (!formValues.profile) {
      newErrors.profile = "Зураг оруулна уу";
    }

    // ✅ Birthday шалгах
    if (!formValues.birthday) {
      newErrors.birthday = "Он сар өдрөө оруулна уу";
    } else {
      const selectedDate = new Date(formValues.birthday);
      const today = new Date();

      // Future date шалгах
      if (selectedDate > today) {
        newErrors.birthday = "Ирээдүйн огноо сонгох боломжгүй";
      }

      // 18 нас шалгах
      const age = calculateAge(formValues.birthday);
      if (age < 18) {
        newErrors.birthday = "Та 18 ба түүнээс дээш настай байх ёстой";
      }
    }

    // Error set хийх
    setError(newErrors);

    // Алдаа байхгүй бол continue
    if (Object.keys(newErrors).length === 0) {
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
        <div className="bg-white w-[480px] flex gap-8 flex-col items-center h-[655px] p-6">
          {/* Header */}
          <div className="w-[416px] h-[129px] flex flex-col justify-center gap-2">
            <img
              src="48cbcd1fb0c85cb83db9b8c1218a4675117f8e3f (1).png"
              alt="logo"
              className="w-[60px] h-[60px]"
            />
            <h1 className="text-2xl font-semibold mt-2">Join Us! 😎</h1>
            <h6 className="text-lg text-[#8E8E8E] mt-1 w-[416px] h-[22px]">
              Please provide all current information accurately.
            </h6>
          </div>

          {/* Date input */}
          <div className="w-[416px] flex flex-col gap-2">
            <p>Date of birth</p>
            <input
              type="date"
              name="birthday"
              value={formValues.birthday}
              onChange={handleDateChange}
              max={new Date().toISOString().split("T")[0]} // future date blocked
              className={`w-full border rounded p-3 focus:outline-none ${
                error.birthday ? "border-red-500" : "border-gray-300"
              }`}
            />
            {/* Birthday error */}
            {error.birthday && (
              <p className="text-red-500 text-sm">{error.birthday}</p>
            )}
          </div>

          {/* Upload */}
          <div>
            <label
              htmlFor="profile-upload"
              className={`w-[416px] h-[200px] flex items-center justify-center border-2 rounded-lg cursor-pointer ${
                error.profile
                  ? "border-red-500 bg-red-50"
                  : preview
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 bg-gray-50"
              } hover:border-blue-600 hover:bg-blue-100 transition-all duration-200 mb-4`}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <span className="text-gray-400">Click to upload image</span>
              )}
            </label>
            <input
              id="profile-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            {/* Profile error */}
            {error.profile && (
              <p className="text-red-500 text-sm mt-1">{error.profile}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 px-8">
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
              Continue 3/3
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
