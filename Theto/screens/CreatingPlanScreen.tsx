import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, ActivityIndicator } from 'react-native';
import { DisplaySmall, BodyMedium } from '../components';

const steps = [
  { text: 'Analyzing your skill level', delay: 0 },
  { text: 'Defining your performance goals', delay: 1000 },
  { text: 'Curating personalized drills', delay: 2500 },
  { text: 'Finalizing your weekly schedule', delay: 4000 },
];

const CreatingPlanScreen = () => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    // Update steps
    steps.forEach((step, index) => {
      setTimeout(() => {
        setCurrentStep(index);
      }, step.delay);
    });

    return () => clearInterval(progressInterval);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1 justify-between px-6 py-12">
        <View className="flex-1 justify-center">
          {/* Animated Icon */}
          <View className="items-center mb-12">
            <View className="w-32 h-32 items-center justify-center rounded-3xl bg-primary/10 mb-8">
              <Text className="text-7xl">🧠</Text>
            </View>

            <DisplaySmall className="text-center mb-12">
              Creating your custom plan...
            </DisplaySmall>

            {/* Progress Steps */}
            <View className="w-full max-w-sm gap-5">
              {steps.map((step, index) => {
                const isCompleted = index < currentStep;
                const isCurrent = index === currentStep;
                const isPending = index > currentStep;

                return (
                  <View key={index} className="flex-row items-center gap-4">
                    <View className="w-6 items-center justify-center">
                      {isCompleted && (
                        <View className="w-6 h-6 items-center justify-center rounded-full bg-primary">
                          <Text className="text-white text-xs font-bold">✓</Text>
                        </View>
                      )}
                      {isCurrent && (
                        <ActivityIndicator size="small" color="#10B981" />
                      )}
                      {isPending && (
                        <View className="w-6 h-6 items-center justify-center rounded-full border-2 border-border-light dark:border-border-dark">
                          <Text className="text-text-tertiary-light dark:text-text-tertiary-dark text-xs">⏳</Text>
                        </View>
                      )}
                    </View>
                    <BodyMedium
                      className={
                        isCompleted || isCurrent
                          ? 'text-text-primary-light dark:text-text-primary-dark'
                          : 'text-text-tertiary-light dark:text-text-tertiary-dark'
                      }
                    >
                      {step.text}
                    </BodyMedium>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        {/* Progress Bar */}
        <View className="w-full max-w-md mx-auto">
          <View className="items-center mb-4">
            <Text className="text-text-primary-light dark:text-text-primary-dark text-6xl font-bold tracking-tight">
              {progress}%
            </Text>
          </View>
          <View className="bg-surface-light dark:bg-surface-dark rounded-full h-3 overflow-hidden">
            <View
              className="h-3 rounded-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CreatingPlanScreen;
