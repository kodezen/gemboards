import '../../tailwind.scss';

import React from "react";
import Datepicker from "react-advance-datepicker";

const DateTimePicker = ({ 
  variant = "input", // IF YOU WANT SHOW THE DATE PICKER DIRECTLY, DECLARE ANY VARIANT YOU WANT EXCEPT "input"
  value, 
  onChange, 
  isDisabled = false, 
  ...props 
}) => {
  const normalizedValue = {
    startDate: value ? new Date(value) : new Date(),
    endDate: value ? new Date(value) : new Date(),
  };
  return (
    <Datepicker
      useRange={false}
      asSingle={true}
      containerClassName={variant === "input" ? "relative w-full" : "relative w-full zenboards-date-picker"}
      inputClassName={variant === "input" ? "w-full border-[1px] border-[##e4e4e7] focus:border-[none] rounded-sm focus:ring-0 focus:outline-none bg-white placeholder:text-black text-[14px] px-[24px] py-[10px]" : "hidden"}
      toggleClassName={variant === "input" ? "absolute bg-transparent rounded-r-lg text-black right-0 h-full px-3 text-gray-400 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed" : "hidden"}
      primaryColor="blue"
      value={normalizedValue}
      minDate={new Date()}
      onChange={onChange}
      disabled={isDisabled}
      configs={{
        theme: "light"
      }}
      {...props}
    />
  );
};

export default DateTimePicker;
