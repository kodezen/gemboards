import React from 'react';
import Select from 'react-select';

const BoardSelect = ({ field, form, options, placeholder, suffix="" }) => {
  const value = options.find(option => option.value === field.value) || null;

  const handleChange = (selectedOption) => {
    form.setFieldValue(field.name, selectedOption ? selectedOption.value : '');
  };

  return (
    <Select
      value={value}
      onChange={handleChange}
      options={options}
      placeholder={placeholder}
      isClearable
      className={`zen-com-select ${suffix && "zen-com-select--" + suffix}`}
      classNamePrefix={`zen-com-select ${suffix && "zen-com-select-" + suffix}`}
    />
  );
};

export default BoardSelect;
