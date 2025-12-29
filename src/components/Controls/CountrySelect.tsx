// Searchable country dropdown component
import React, { useMemo } from 'react';
import Select, { type SingleValue, type StylesConfig } from 'react-select';
import { countries, type Country } from '../../utils/countries';

interface CountryOption {
  value: string;
  label: string;
  country: Country;
}

interface CountrySelectProps {
  value: Country | null;
  onChange: (country: Country | null) => void;
  placeholder?: string;
  disabled?: boolean;
}

const CountrySelect: React.FC<CountrySelectProps> = ({
  value,
  onChange,
  placeholder = 'Select a country...',
  disabled = false,
}) => {
  // Create options from countries
  const options: CountryOption[] = useMemo(() => {
    return countries.map(country => ({
      value: country.code,
      label: `${country.flag} ${country.name}`,
      country,
    }));
  }, []);
  
  // Find selected option
  const selectedOption = useMemo(() => {
    if (!value) return null;
    return options.find(opt => opt.value === value.code) || null;
  }, [value, options]);
  
  // Handle change
  const handleChange = (option: SingleValue<CountryOption>) => {
    onChange(option ? option.country : null);
  };
  
  // Custom styles for react-select
  const customStyles: StylesConfig<CountryOption, false> = {
    control: (base, state) => ({
      ...base,
      background: 'rgba(10, 10, 15, 0.8)',
      borderColor: state.isFocused ? '#ff6b35' : 'rgba(255, 255, 255, 0.1)',
      borderRadius: '10px',
      minHeight: '48px',
      boxShadow: state.isFocused ? '0 0 0 3px rgba(255, 107, 53, 0.2)' : 'none',
      '&:hover': {
        borderColor: state.isFocused ? '#ff6b35' : 'rgba(255, 255, 255, 0.2)',
      },
    }),
    menu: (base) => ({
      ...base,
      background: 'rgba(26, 26, 46, 0.95)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '10px',
      overflow: 'hidden',
      zIndex: 100,
    }),
    menuList: (base) => ({
      ...base,
      padding: '4px',
      maxHeight: '300px',
    }),
    option: (base, state) => ({
      ...base,
      background: state.isSelected 
        ? '#ff6b35' 
        : state.isFocused 
          ? 'rgba(255, 107, 53, 0.2)' 
          : 'transparent',
      color: state.isSelected ? '#0a0a0f' : '#ffffff',
      cursor: 'pointer',
      borderRadius: '6px',
      margin: '2px 0',
      '&:active': {
        background: '#ff6b35',
      },
    }),
    singleValue: (base) => ({
      ...base,
      color: '#ffffff',
      fontSize: '14px',
    }),
    input: (base) => ({
      ...base,
      color: '#ffffff',
    }),
    placeholder: (base) => ({
      ...base,
      color: '#b8b8d0',
      opacity: 0.6,
    }),
    indicatorSeparator: () => ({
      display: 'none',
    }),
    dropdownIndicator: (base, state) => ({
      ...base,
      color: state.isFocused ? '#ff6b35' : '#b8b8d0',
      '&:hover': {
        color: '#ff6b35',
      },
    }),
    clearIndicator: (base) => ({
      ...base,
      color: '#b8b8d0',
      '&:hover': {
        color: '#ff6b35',
      },
    }),
  };
  
  // Custom filter to search by name
  const filterOption = (option: { label: string; data: CountryOption }, inputValue: string) => {
    const searchTerm = inputValue.toLowerCase();
    return (
      option.data.country.name.toLowerCase().includes(searchTerm) ||
      option.data.country.code.toLowerCase().includes(searchTerm)
    );
  };
  
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-text-secondary mb-2">
        Country
      </label>
      <Select<CountryOption>
        options={options}
        value={selectedOption}
        onChange={handleChange}
        placeholder={placeholder}
        isDisabled={disabled}
        isSearchable
        isClearable
        styles={customStyles}
        filterOption={filterOption}
        classNamePrefix="react-select"
        noOptionsMessage={() => 'No countries found'}
      />
    </div>
  );
};

export default CountrySelect;
