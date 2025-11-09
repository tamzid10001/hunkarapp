import React from 'react';
import { View, Text } from 'react-native';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  showLabel?: boolean;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStep,
  totalSteps,
  showLabel = true,
  className = '',
}) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <View className={`flex flex-col gap-2 ${className}`}>
      {showLabel && (
        <Text className="text-text-secondary-light dark:text-text-secondary-dark text-label-md">
          Step {currentStep} of {totalSteps}
        </Text>
      )}
      <View className="w-full rounded-full bg-surface-light dark:bg-surface-dark h-2 overflow-hidden">
        <View
          className="h-2 rounded-full bg-primary transition-all"
          style={{ width: `${progress}%` }}
        />
      </View>
    </View>
  );
};

export default ProgressBar;
