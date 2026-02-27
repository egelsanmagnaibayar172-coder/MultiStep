"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ContactInfo, PrivateInfo, ProfileImage, Success } from "./steps";
import { initialValues } from "../constants/initial-values";

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    const savedStep = localStorage.getItem("currentStep");
    const savedValues = localStorage.getItem("formValues");

    if (savedStep && Number(savedStep) < 4) setCurrentStep(Number(savedStep));
    else setCurrentStep(1);

    if (savedValues) setFormValues(JSON.parse(savedValues));
  }, []);

  useEffect(() => {
    if (currentStep < 4) localStorage.setItem("currentStep", currentStep);
  }, [currentStep]);

  useEffect(() => {
    localStorage.setItem("formValues", JSON.stringify(formValues));
  }, [formValues]);

  const [direction, setDirection] = useState(1);

  const handleNext = () => {
    setDirection(1);
    setCurrentStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentStep((prev) => prev - 1);
  };

  const steps = [
    <PrivateInfo
      key="step1"
      formValues={formValues}
      setFormValues={setFormValues}
      formErrors={formErrors}
      setFormErrors={setFormErrors}
      handleClick={handleNext}
      handlePrev={handlePrev}
    />,
    <ContactInfo
      key="step2"
      formValues={formValues}
      setFormValues={setFormValues}
      formErrors={formErrors}
      setFormErrors={setFormErrors}
      handleClick={handleNext}
      handlePrev={handlePrev}
    />,
    <ProfileImage
      key="step3"
      formValues={formValues}
      setFormValues={setFormValues}
      formErrors={formErrors}
      setFormErrors={setFormErrors}
      handleClick={handleNext}
      handlePrev={handlePrev}
    />,
    <Success
      key="step4"
      onReset={() => {
        localStorage.removeItem("currentStep");
        localStorage.removeItem("formValues");
        setCurrentStep(1);
        setFormValues(initialValues);
      }}
    />,
  ];

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-blue-50">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 100 * direction }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 * direction }}
          transition={{ duration: 0.4 }}
        >
          {steps[currentStep - 1]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
