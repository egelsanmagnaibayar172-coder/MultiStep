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
  const [error, setError] = useState({});
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (!file) {
      setError({ ...error, profile: "Зураг оруулна уу" });
      return;
    }

    setPreview(URL.createObjectURL(file));
    setFormValues({ ...formValues, profile: file });
    setError({ ...error, profile: "" });
  };

  const handleFileChange = (e) => handleFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    setError({ ...error, birthday: "" });
  };

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate()))
      age--;
    return age;
  };

  const handleSubmit = () => {
    const newErrors = {};

    if (!formValues.profile || !(formValues.profile instanceof File))
      newErrors.profile = "Зураг оруулна уу";

    if (!formValues.birthday) newErrors.birthday = "Он сар өдрөө оруулна уу";
    else {
      const selectedDate = new Date(formValues.birthday);
      const today = new Date();
      if (selectedDate > today)
        newErrors.birthday = "Ирээдүйн огноо сонгох боломжгүй";
      if (calculateAge(formValues.birthday) < 18)
        newErrors.birthday = "Та 18 ба түүнээс дээш настай байх ёстой";
    }

    setError(newErrors);
    if (Object.keys(newErrors).length === 0) handleClick();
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
          <div className="w-[416px] flex flex-col gap-1 mt-4">
            <p>Date of birth *</p>
            <input
              type="date"
              name="birthday"
              value={formValues.birthday}
              onChange={handleDateChange}
              max={new Date().toISOString().split("T")[0]}
              className={`w-full border rounded p-3 focus:outline-none ${error.birthday ? "border-red-500" : "border-gray-300"}`}
            />
            {error.birthday && (
              <p className="text-red-500 text-sm">{error.birthday}</p>
            )}
          </div>

          {/* Upload */}
          <div className="w-[416px] mt-4 flex flex-col gap-1">
            <p>Profile image *</p>
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => document.getElementById("profile-upload").click()} // click-ийг шиднэ
              className={`w-full h-[200px] flex items-center justify-center border-2 rounded-lg cursor-pointer ${error.profile ? "border-red-500 bg-red-50" : preview ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"} ${isDragging ? "bg-blue-100" : ""} transition-all duration-200`}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <span className="text-gray-400">
                  Drag & Drop or Click to upload image
                </span>
              )}
              <input
                id="profile-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
            {error.profile && (
              <p className="text-red-500 text-sm mt-1">{error.profile}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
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
