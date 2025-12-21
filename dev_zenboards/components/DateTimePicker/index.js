import '../../tailwind.scss';

import React from "react";
import Datepicker from "react-advance-datepicker";

const DateTimePicker = ({ value, onChange, isDisabled = false, ...props }) => {
  const normalizedValue = {
    startDate: value ? new Date(value) : new Date(),
    endDate: value ? new Date(value) : new Date(),
  };
  return (
    <Datepicker
      useRange={false}
      asSingle={true}
      containerClassName="relative w-full zenboards-date-picker"
      // MIGHT NEED IN FUTURE. THIS WAS SHOWING A INPUT. CLICKING ON IT THE DATE DROPDOWN WAS SHOWING. NOW SHOWING THE DROPDOWN DIRECTLY. THERE ARE ALSO SOME CSS IN tailwind.css FILE. USING zenboards-date-picker CLASS TO SHOW THE DATA DROPDOWN DIRECTLY.  
      // inputClassName="w-full border-[1px] border-[##e4e4e7] focus:border-[none] rounded-sm focus:ring-0 focus:outline-none bg-white placeholder:text-black text-[14px] px-[24px] py-[10px]"
      // toggleClassName="absolute bg-transparent rounded-r-lg text-black right-0 h-full px-3 text-gray-400 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed"
      inputClassName="hidden"
      toggleClassName="hidden"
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
