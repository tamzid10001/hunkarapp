import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import { Button, Header, ProgressBar, HeadingXL, BodyMedium } from '../components';

const ageRanges = [
  { range: 'Under 13', icon: '👶' },
  { range: '13-17', icon: '🧒' },
  { range: '18-25', icon: '🏃' },
  { range: '26-35', icon: '⚽' },
  { range: '36+', icon: '🎖️' },
];

const AgeSelectionScreen = () => {
  const [selectedAge, setSelectedAge] = useState('18-25');

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => setSelectedAge(item.range)}
      className={`flex-1 flex-col items-center justify-center gap-4 rounded-xl border-2 p-6 min-h-[120px]
        ${
          selectedAge === item.range
            ? 'border-primary bg-primary/10'
            : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark'
        }
      `}
    >
      <Text className="text-4xl">{item.icon}</Text>
      <Text
        className={`text-body-md font-bold ${
          selectedAge === item.range
            ? 'text-primary'
            : 'text-text-primary-light dark:text-text-primary-dark'
        }`}
      >
        {item.range}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1">
        <Header onBack={() => {}} />

        <View className="px-6">
          <ProgressBar currentStep={3} totalSteps={8} className="mb-8" />

          <HeadingXL className="mb-2">How old are you?</HeadingXL>
          <BodyMedium className="mb-8 text-text-secondary-light dark:text-text-secondary-dark">
            This helps us tailor your training plan
          </BodyMedium>
        </View>

        {/* Age Grid */}
        <View className="flex-1 px-6">
          <FlatList
            data={ageRanges}
            renderItem={renderItem}
            keyExtractor={(item) => item.range}
            numColumns={2}
            columnWrapperStyle={{ gap: 12 }}
            contentContainerStyle={{ gap: 12 }}
            showsVerticalScrollIndicator={false}
          />
        </View>

        <View className="px-6 py-4 border-t border-border-light dark:border-border-dark">
          <Button variant="primary" size="lg" fullWidth onPress={() => {}}>
            Continue
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default AgeSelectionScreen;
