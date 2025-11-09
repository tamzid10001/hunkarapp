import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';

interface HeaderProps {
  onBack?: () => void;
  rightAction?: React.ReactNode;
  showBackButton?: boolean;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  onBack,
  rightAction,
  showBackButton = true,
  className = '',
}) => {
  return (
    <View className={`flex-row items-center justify-between px-4 py-4 ${className}`}>
      {showBackButton ? (
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 items-center justify-center rounded-lg active:bg-surface-light dark:active:bg-surface-dark"
        >
          <Text className="text-text-primary-light dark:text-text-primary-dark text-heading-lg">
            ←
          </Text>
        </TouchableOpacity>
      ) : (
        <View className="w-10" />
      )}
      {rightAction || <View className="w-10" />}
    </View>
  );
};

export default Header;
