import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';

const features = [
  { name: 'Record', description: 'Capture your technique', icon: 'videocam' },
  { name: 'Progress', description: 'Track improvement', icon: 'analytics' },
  { name: 'Settings', description: 'Customize experience', icon: 'settings' },
];

const SetupCompleteScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-dark text-white">
      <View className="flex-1 justify-center p-6">
        <View className="text-center mb-10">
          <Text className="text-3xl font-bold tracking-tight text-white text-center">You're all set!</Text>
        </View>

        <View className="space-y-4">
          {features.map((feature) => (
            <View key={feature.name} className="flex-row items-center gap-4 rounded-lg bg-surface-dark p-4">
              <View className="flex h-12 w-12 items-center justify-center rounded-full bg-black/20">
                <Text className="text-primary text-2xl">{feature.icon}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-base font-bold text-white">{feature.name}</Text>
                <Text className="text-sm text-white/70">{feature.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className="pb-4 pt-8 px-6">
        <TouchableOpacity className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-5 bg-primary">
          <Text className="text-background-dark text-base font-bold">Enter Theto</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SetupCompleteScreen;
