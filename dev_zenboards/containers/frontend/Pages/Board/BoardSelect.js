// File: FormikSelect.jsx
import React from 'react';
import Select from 'react-select';

const BoardSelect = ({ field, form, options, placeholder }) => {
  const value = options.find(option => option.value === field.value) || null;

  const handleChange = (selectedOption) => {
    form.setFieldValue(field.name, selectedOption ? selectedOption.value : '');
  };

  const customStyles = {
    container: (provided) => ({
      ...provided,
      width: '100%',        // take full width of parent
    }),
    control: (provided, state) => ({
      ...provided,
      borderRadius: '4px',
      border: '1px solid #E0E4E8',
      fontSize: '14px',
      minHeight: '40px',    // match Chakra Input height
      width: '100%',
      boxShadow: state.isFocused ? '0 0 0 1px #6B38EC' : 'none',
      '&:hover': {
        borderColor: '#6B38EC',
      },
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#738496',
      fontSize: '14px',
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#000',
      fontSize: '14px',
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? '#E9F2FF' : '#fff',
      color: '#000',
      cursor: 'pointer',
      fontSize: '14px',
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: '#000',
    }),
    indicatorSeparator: () => ({ display: 'none' }),
  };

  return (
    <Select
      value={value}
      onChange={handleChange}
      options={options}
      placeholder={placeholder}
      isClearable
      styles={customStyles}
    />
  );
};

export default BoardSelect;
