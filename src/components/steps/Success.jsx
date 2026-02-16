"use client";

import { motion } from "framer-motion";
import { animationVariant } from "@/constants/animation-variant";

export default function Success() {
  return (
    <motion.div
      initial="enter"
      animate="active"
      exit="exit"
      variants={animationVariant}
      transition={{ duration: 0.5 }}
      className="flex justify-center"
    >
      <div className="w-screen h-screen flex flex-col items-center justify-center bg-blue-50">
        <div className="bg-white flex flex-col  justify-center w-[480px] h-[193px] p-6">
          <img
            src="48cbcd1fb0c85cb83db9b8c1218a4675117f8e3f (1).png"
            alt="logo"
            className="w-[60px] h-[60px]"
          />
          <h1 className="text-2xl mt-3">You're All Set 🔥</h1>
          <h6 className="text-lg text-gray-400 mt-2">
            We have received your submission. Thank you!
          </h6>
        </div>
      </div>
    </motion.div>
  );
}
