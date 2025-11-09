import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';

interface SelectionCardProps {
  title: string;
  description?: string;
  details?: string;
  icon?: React.ReactNode;
  selected?: boolean;
  onPress?: () => void;
  className?: string;
}

const SelectionCard: React.FC<SelectionCardProps> = ({
  title,
  description,
  details,
  icon,
  selected = false,
  onPress,
  className = '',
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`
        rounded-xl
        border-2
        p-4
        ${
          selected
            ? 'border-primary bg-primary/5 dark:bg-primary/10'
            : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark'
        }
        active:scale-[0.98]
        transition-all
        ${className}
      `}
    >
      <View className="flex-row items-start gap-4">
        {icon && (
          <View
            className={`
              flex
              size-12
              shrink-0
              items-center
              justify-center
              rounded-lg
              ${
                selected
                  ? 'bg-primary/20'
                  : 'bg-surface-light-elevated dark:bg-surface-dark-elevated'
              }
            `}
          >
            {icon}
          </View>
        )}
        <View className="flex-1 flex-col justify-center gap-1">
          <Text className="text-text-primary-light dark:text-text-primary-dark text-body-md font-semibold">
            {title}
          </Text>
          {description && (
            <Text className="text-text-secondary-light dark:text-text-secondary-dark text-body-sm">
              {description}
            </Text>
          )}
          {details && (
            <Text className="text-text-tertiary-light dark:text-text-tertiary-dark text-body-sm">
              {details}
            </Text>
          )}
        </View>
        {selected && (
          <View className="size-6 items-center justify-center rounded-full bg-primary">
            <Text className="text-white text-xs font-bold">✓</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default SelectionCard;
