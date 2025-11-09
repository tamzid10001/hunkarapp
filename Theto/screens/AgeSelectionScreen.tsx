import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';

const ageRanges = [
  { range: 'Under 13', icon: 'child_care' },
  { range: '13-17', icon: 'skateboarding' },
  { range: '18-25', icon: 'directions_run' },
  { range: '26-35', icon: 'sports_soccer' },
  { range: '36+', icon: 'elderly' },
];

const AgeSelectionScreen = () => {
  const [selectedAge, setSelectedAge] = useState('18-25');

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => setSelectedAge(item.range)}
      className={`flex-1 flex-col items-center justify-center gap-3 rounded-lg border-2 p-4 text-center cursor-pointer transition-all
        ${selectedAge === item.range ? 'border-primary bg-primary/20 ring-4 ring-primary/20' : 'border-white/10 bg-white/5'}`}
    >
      <Text className="text-white text-3xl">{item.icon}</Text>
      <Text className={`text-base font-bold leading-tight ${selectedAge === item.range ? 'text-primary' : 'text-white'}`}>{item.range}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-background-dark">
      <View className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <View className="flex items-center p-4 pb-2">
          <TouchableOpacity className="text-white flex size-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5">
             <Text className="text-2xl">←</Text>
          </TouchableOpacity>
        </View>

        {/* Progress Bar */}
        <View className="flex flex-col gap-3 p-4">
          <Text className="text-white text-base font-medium">Step 3 of 8</Text>
          <View className="rounded-full bg-white/20 h-2">
            <View className="h-2 rounded-full bg-primary" style={{ width: '37.5%' }}></View>
          </View>
        </View>

        {/* Headline */}
        <View className="px-4 pt-6 pb-2">
          <Text className="text-white tracking-tight text-3xl font-bold leading-tight">How old are you?</Text>
          <Text className="text-white/60 mt-2">This helps us tailor your training plan.</Text>
        </View>

        {/* Age Grid */}
        <FlatList
          data={ageRanges}
          renderItem={renderItem}
          keyExtractor={(item) => item.range}
          numColumns={2}
          contentContainerStyle={{ padding: 16 }}
          columnWrapperStyle={{ gap: 16 }}
        />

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

export default AgeSelectionScreen;
