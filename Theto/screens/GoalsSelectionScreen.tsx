import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Button, Header, ProgressBar, HeadingXL, BodySmall } from '../components';

const goals = [
  { name: 'Improve shooting', icon: '🎯' },
  { name: 'Better dribbling', icon: '⚽' },
  { name: 'First touch', icon: '👟' },
  { name: 'Passing accuracy', icon: '🎪' },
  { name: 'Weak foot', icon: '👣' },
  { name: 'Speed', icon: '⚡' },
];

const GoalsSelectionScreen = () => {
  const [selectedGoals, setSelectedGoals] = useState(['Improve shooting']);

  const toggleGoal = (goalName: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalName)
        ? prev.filter((g) => g !== goalName)
        : [...prev, goalName]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Header onBack={() => {}} />

        <View className="px-6">
          <ProgressBar currentStep={4} totalSteps={8} className="mb-8" />

          <HeadingXL className="mb-2">What are your main goals?</HeadingXL>
          <BodySmall className="mb-8">(Select all that apply)</BodySmall>

          <View className="flex-row flex-wrap gap-3 mb-6">
            {goals.map((goal) => {
              const isSelected = selectedGoals.includes(goal.name);
              return (
                <TouchableOpacity
                  key={goal.name}
                  onPress={() => toggleGoal(goal.name)}
                  className={`flex-1 min-w-[45%] gap-3 rounded-xl border-2 p-4
                    ${
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark'
                    }
                  `}
                >
                  <View className="flex-row items-center justify-between">
                    <Text className="text-3xl">{goal.icon}</Text>
                    <View
                      className={`size-6 rounded-full border-2 items-center justify-center
                        ${
                          isSelected
                            ? 'border-primary bg-primary'
                            : 'border-border-light dark:border-border-dark'
                        }
                      `}
                    >
                      {isSelected && <Text className="text-white text-xs font-bold">✓</Text>}
                    </View>
                  </View>
                  <Text
                    className={`text-body-md font-semibold
                      ${
                        isSelected
                          ? 'text-primary'
                          : 'text-text-primary-light dark:text-text-primary-dark'
                      }
                    `}
                  >
                    {goal.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View className="px-6 py-4 border-t border-border-light dark:border-border-dark">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onPress={() => {}}
          disabled={selectedGoals.length === 0}
        >
          Continue ({selectedGoals.length} selected)
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default GoalsSelectionScreen;
