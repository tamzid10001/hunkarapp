import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';

const positions = ['FWD', 'WING', 'MID', 'DEF', 'GK'];

const SelectPositionScreen = () => {
  const [selectedPosition, setSelectedPosition] = useState('MID');

  return (
    <SafeAreaView className="flex-1 bg-background-dark text-white">
      <View className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <View className="flex items-center p-4 pb-2 justify-between">
          <TouchableOpacity className="text-white flex size-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>
        </View>

        {/* Progress Bar */}
        <View className="flex flex-col gap-3 p-4">
          <Text className="text-white text-base font-medium">Step 1 of 8</Text>
          <View className="rounded-full bg-white/20 h-2">
            <View className="h-2 rounded-full bg-primary" style={{ width: '12.5%' }}></View>
          </View>
        </View>

        {/* Headline */}
        <View className="px-4 pt-6 pb-2">
          <Text className="text-white tracking-tight text-3xl font-bold leading-tight text-center">What position do you play?</Text>
        </View>

        {/* Pitch Diagram */}
        <View className="flex-grow items-center justify-center w-full max-w-sm mx-auto aspect-[3/4]">
          {/* Pitch Outline */}
          <View className="absolute inset-0 flex items-center justify-center">
            <View className="h-full w-full rounded-xl border-2 border-slate-700/50 bg-green-900/40 p-4">
              {/* Center Circle */}
              <View className="absolute left-1/2 top-1/2 h-1/4 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-700/50" />
              {/* Center Line */}
              <View className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-slate-700/50" />
              {/* Goal Areas */}
              <View className="absolute left-1/2 top-[5%] h-[15%] w-1/2 -translate-x-1/2 rounded-b-lg border-2 border-l-2 border-r-2 border-b-2 border-t-0 border-slate-700/50" />
              <View className="absolute bottom-[5%] left-1/2 h-[15%] w-1/2 -translate-x-1/2 rounded-t-lg border-2 border-l-2 border-r-2 border-t-2 border-b-0 border-slate-700/50" />
            </View>
          </View>
          {/* Position markers will go here */}
        </View>

        {/* Footer with Button */}
        <View className="sticky bottom-0 bg-background-dark/80 backdrop-blur-sm pt-3 pb-6 px-4">
          <TouchableOpacity className="flex items-center justify-center overflow-hidden rounded-full h-14 px-5 flex-1 bg-primary">
            <Text className="text-background-dark text-base font-bold">Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SelectPositionScreen;
