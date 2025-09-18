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
      width: '100%',       
    }),
    control: (provided, state) => ({
      ...provided,
      borderRadius: '4px',
      border: '1px solid var(--zenboards-border-color)',
      fontSize: '14px',
      minHeight: '40px',   
      width: '100%',
      boxShadow: state.isFocused ? 'var(--zenboards-box-shadow)' : 'none',
      '&:hover': {
        borderColor: 'var(--zenboards-primary-color)',
      },
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#738496',
      fontSize: '14px',
    }),
    singleValue: (provided) => ({
      ...provided,
      color: 'var(--zenboards-text-color)',
      fontSize: '14px',
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? 'var(--zenboards-border-color)' : '#fff',
      color: 'var(--zenboards-text-color)',
      cursor: 'pointer',
      fontSize: '14px',
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: 'var(--zenboards-text-color)',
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
