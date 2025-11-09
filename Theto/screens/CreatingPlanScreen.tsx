import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';

const CreatingPlanScreen = () => {
  const progress = 67;

  return (
    <SafeAreaView className="flex-1 bg-background-dark">
      <View className="relative z-10 flex flex-col items-center justify-between h-full p-6 sm:p-8">
        {/* Spacer */}
        <View className="flex-grow justify-center">
          <View className="flex flex-col items-center text-center">
            {/* Animated Icon Placeholder */}
            <View className="mb-8">
              <Text className="text-primary text-7xl">🧠</Text>
            </View>

            {/* Headline */}
            <Text className="text-white tracking-tight text-3xl sm:text-4xl font-bold leading-tight mb-12">
              Creating your custom plan...
            </Text>

            {/* Checklists */}
            <View className="w-full space-y-4 text-left max-w-sm">
              <View className="flex-row items-center gap-x-4">
                <Text className="text-primary text-xl">✓</Text>
                <Text className="text-white/90 text-base">Analyzing your skill level</Text>
              </View>
              <View className="flex-row items-center gap-x-4">
                <Text className="text-primary text-xl">✓</Text>
                <Text className="text-white/90 text-base">Defining your performance goals</Text>
              </View>
              <View className="flex-row items-center gap-x-4">
                 {/* Spinner Placeholder */}
                <View className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                <Text className="text-white text-base font-medium">Curating personalized drills</Text>
              </View>
              <View className="flex-row items-center gap-x-4 opacity-50">
                <Text className="text-white/50 text-xl">⏳</Text>
                <Text className="text-white/70 text-base">Finalizing your weekly schedule</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Progress Bar and Percentage */}
        <View className="relative z-10 w-full max-w-md mx-auto pt-8">
          <View className="flex flex-col gap-3">
            <View className="flex items-center justify-center">
              <Text className="text-white text-5xl font-bold tracking-tighter">{progress}%</Text>
            </View>
            <View className="bg-white/10 rounded-full h-2 mt-2">
              <View className="h-2 rounded-full bg-primary" style={{ width: `${progress}%` }}></View>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CreatingPlanScreen;
