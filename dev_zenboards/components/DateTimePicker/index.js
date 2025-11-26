import '../../tailwind.scss';

import Datepicker from "react-advance-datepicker";
import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Box, Input, Flex } from "@chakra-ui/react";

const DateTimePicker = ({value, onChange, isDisabled=false}) => {
  const normalizedValue = {
    startDate: value ? new Date(value) : new Date(),
    endDate: value ? new Date(value) : new Date(),
  };
  return (
      <Datepicker
        mode="date"
        useRange={false} 
        asSingle={true} 
        containerClassName="relative w-full" 
        inputClassName="w-full border-[1px] border-[##e4e4e7] focus:border-[none] rounded-sm focus:ring-0 bg-white dark:bg-white dark:placeholder:text-black text-[14px] px-[24px] py-[10px]"  
        toggleClassName="absolute bg-transparent rounded-r-lg text-black right-0 h-full px-3 text-gray-400 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed"
        primaryColor="white"
        value={normalizedValue}
        minDate={new Date()} 
        onChange={onChange}
        disabled={isDisabled}
      />
  );
};

export default DateTimePicker;
