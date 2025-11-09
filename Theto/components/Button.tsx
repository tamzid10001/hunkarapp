import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  onPress,
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  className = '',
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary active:bg-primary-dark';
      case 'secondary':
        return 'bg-surface-dark-elevated dark:bg-surface-light-elevated active:bg-surface-dark';
      case 'outline':
        return 'bg-transparent border-2 border-border-light dark:border-border-dark active:bg-surface-light dark:active:bg-surface-dark';
      case 'ghost':
        return 'bg-transparent active:bg-surface-light dark:active:bg-surface-dark';
      default:
        return 'bg-primary active:bg-primary-dark';
    }
  };

  const getTextStyles = () => {
    switch (variant) {
      case 'primary':
        return 'text-white font-bold';
      case 'secondary':
        return 'text-text-primary-dark dark:text-text-primary-light font-semibold';
      case 'outline':
        return 'text-text-primary-light dark:text-text-primary-dark font-semibold';
      case 'ghost':
        return 'text-primary font-semibold';
      default:
        return 'text-white font-bold';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'h-10 px-4';
      case 'md':
        return 'h-12 px-6';
      case 'lg':
        return 'h-14 px-8';
      default:
        return 'h-12 px-6';
    }
  };

  const getTextSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'text-label-md';
      case 'md':
        return 'text-label-lg';
      case 'lg':
        return 'text-body-lg';
      default:
        return 'text-label-lg';
    }
  };

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      className={`
        rounded-xl
        ${getVariantStyles()}
        ${getSizeStyles()}
        ${fullWidth ? 'w-full' : ''}
        ${isDisabled ? 'opacity-50' : ''}
        flex-row
        items-center
        justify-center
        ${className}
      `}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#FFFFFF' : '#10B981'}
          size="small"
        />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon && <View>{icon}</View>}
          <Text className={getTextStyles() + ' ' + getTextSizeStyles()}>
            {children}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default Button;
