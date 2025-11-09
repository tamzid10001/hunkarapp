import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';

const frequencies = [
  {
    freq: '2-3 times/week',
    desc: 'For casual improvement',
    icon: 'directions_run',
  },
  {
    freq: '4-5 times/week',
    desc: 'For consistent progress',
    icon: 'timer',
  },
  {
    freq: '6+ times/week',
    desc: 'For elite performance',
    icon: 'workspace_premium',
  },
];

const TrainingFrequencyScreen = () => {
  const [selectedFreq, setSelectedFreq] = useState('2-3 times/week');

  return (
    <SafeAreaView className="flex-1 bg-background-dark">
      <View className="flex-1 p-4">
        <TouchableOpacity>
            <Text className="text-white text-2xl">←</Text>
        </TouchableOpacity>

        <Text className="text-white tracking-tight text-3xl font-bold text-center pb-8 pt-6">How often will you train?</Text>

        <View className="flex flex-col gap-4">
          {frequencies.map((item) => (
            <TouchableOpacity
              key={item.freq}
              onPress={() => setSelectedFreq(item.freq)}
              className={`flex-row items-center gap-4 rounded-lg border-2 p-5 cursor-pointer transition-all duration-200 ${
                selectedFreq === item.freq ? 'border-primary' : 'border-solid border-[#3b5443]'
              }`}
            >
              <Text className={`text-3xl ${selectedFreq === item.freq ? 'text-primary' : 'text-gray-400'}`}>{item.icon}</Text>
              <View>
                <Text className="text-white text-base font-medium">{item.freq}</Text>
                <Text className="text-[#9db9a6] text-sm font-normal">{item.desc}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="sticky bottom-0 bg-background-dark pt-4 pb-6 px-4">
        <View className="flex flex-col gap-2">
          <Text className="text-white text-base font-medium">Step 5 of 8</Text>
          <View className="rounded-full bg-[#3b5443] h-2">
            <View className="h-2 rounded-full bg-primary" style={{ width: '62.5%' }}></View>
          </View>
        </View>

        <TouchableOpacity className="mt-5 flex items-center justify-center rounded-full h-14 bg-primary">
          <Text className="text-background-dark text-base font-bold">Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default TrainingFrequencyScreen;
