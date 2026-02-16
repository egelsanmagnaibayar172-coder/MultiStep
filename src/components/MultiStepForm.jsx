"use client";

import { useState } from "react";
import { ContactInfo, PrivateInfo, ProfileImage, Success } from "./steps";
import { initialValues } from "../constants/initial-values";

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});

  const handleNext = () => setCurrentStep((prev) => prev + 1);
  const handlePrev = () => setCurrentStep((prev) => prev - 1);

  switch (currentStep) {
    case 1:
      return (
        <PrivateInfo
          formValues={formValues}
          setFormValues={setFormValues}
          formErrors={formErrors}
          setFormErrors={setFormErrors}
          handleClick={handleNext}
          handlePrev={handlePrev}
        />
      );
    case 2:
      return (
        <ContactInfo
          formValues={formValues}
          setFormValues={setFormValues}
          formErrors={formErrors}
          setFormErrors={setFormErrors}
          handleClick={handleNext}
          handlePrev={handlePrev} 
        />
      );

    case 3:
      return (
        <ProfileImage
          formValues={formValues}
          setFormValues={setFormValues}
          formErrors={formErrors}
          setFormErrors={setFormErrors}
          handleClick={handleNext}
          handlePrev={handlePrev}
        />
      );
    case 4:
      return <Success />;
    default:
      return null;
  }
}
