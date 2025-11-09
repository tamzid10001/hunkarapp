import React, { useState } from 'react';
import { View, TextInput, Text, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  containerClassName?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  icon,
  containerClassName = '',
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className={`flex flex-col gap-2 ${containerClassName}`}>
      {label && (
        <Text className="text-text-primary-light dark:text-text-primary-dark text-label-md">
          {label}
        </Text>
      )}
      <View
        className={`
          flex-row
          items-center
          rounded-xl
          border-2
          px-4
          h-14
          ${
            error
              ? 'border-error-border bg-error-bg dark:bg-error-bg-dark'
              : isFocused
              ? 'border-primary bg-surface-light dark:bg-surface-dark'
              : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark'
          }
        `}
      >
        {icon && <View className="mr-3">{icon}</View>}
        <TextInput
          className={`
            flex-1
            text-text-primary-light
            dark:text-text-primary-dark
            text-body-md
            ${className}
          `}
          placeholderTextColor="#9CA3AF"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </View>
      {error && (
        <Text className="text-error-text dark:text-error-text-dark text-label-sm">
          {error}
        </Text>
      )}
      {!error && helperText && (
        <Text className="text-text-secondary-light dark:text-text-secondary-dark text-label-sm">
          {helperText}
        </Text>
      )}
    </View>
  );
};

export default Input;
