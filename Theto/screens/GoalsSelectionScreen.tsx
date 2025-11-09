import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const goals = [
  { name: 'Improve shooting', icon: 'adjust' },
  { name: 'Better dribbling', icon: 'sports_soccer' },
  { name: 'First touch', icon: 'directions_walk' },
  { name: 'Passing accuracy', icon: 'multiple_stop' },
  { name: 'Weak foot', icon: 'swap_horiz' },
  { name: 'Speed', icon: 'bolt' },
];

const GoalsSelectionScreen = () => {
  // For now, we'll just display the layout. State management for selection will be added later.
  return (
    <SafeAreaView className="flex-1 bg-background-dark text-white">
      <ScrollView>
        <View className="p-4">
          <TouchableOpacity>
            <Text className="text-white text-2xl">←</Text>
          </TouchableOpacity>
        </View>

        <View className="px-4">
          <View className="flex flex-col gap-3">
            <Text className="text-white/80 text-base font-medium">Step 4 of 8</Text>
            <View className="rounded-full bg-white/10 h-2">
              <View className="h-2 rounded-full bg-primary" style={{ width: '50%' }} />
            </View>
          </View>

          <Text className="text-white tracking-tight text-3xl font-bold pt-6 pb-1">What are your main goals?</Text>
          <Text className="text-white/60 text-base font-normal pb-6">(Select all that apply)</Text>

          <View className="grid grid-cols-2 gap-4">
            {goals.map((goal) => (
              <TouchableOpacity
                key={goal.name}
                className="flex-1 gap-4 rounded-lg border-2 border-white/10 bg-white/5 p-4 justify-between"
              >
                <View className="flex-row items-center justify-between">
                  <Text className="text-white text-2xl">{goal.icon}</Text>
                  <View className="size-5 rounded-full border-2 border-white/30" />
                </View>
                <Text className="text-white text-base font-bold">{goal.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
      <View className="sticky bottom-0 bg-background-dark/80 backdrop-blur-sm p-4 pt-8">
        <TouchableOpacity className="w-full rounded-full bg-primary py-4 items-center">
          <Text className="text-background-dark font-bold text-lg">Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default GoalsSelectionScreen;
