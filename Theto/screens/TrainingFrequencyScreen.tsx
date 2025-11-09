import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { Button, SelectionCard, Header, ProgressBar, HeadingXL } from '../components';

const frequencies = [
  {
    freq: '2-3 times/week',
    desc: 'For casual improvement',
    icon: '🏃',
  },
  {
    freq: '4-5 times/week',
    desc: 'For consistent progress',
    icon: '⏱️',
  },
  {
    freq: '6+ times/week',
    desc: 'For elite performance',
    icon: '🏆',
  },
];

const TrainingFrequencyScreen = () => {
  const [selectedFreq, setSelectedFreq] = useState('4-5 times/week');

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Header onBack={() => {}} />

        <View className="px-6">
          <HeadingXL className="text-center mb-8">How often will you train?</HeadingXL>

          <View className="flex flex-col gap-3 mb-6">
            {frequencies.map((item) => (
              <SelectionCard
                key={item.freq}
                title={item.freq}
                description={item.desc}
                icon={<Text className="text-3xl">{item.icon}</Text>}
                selected={selectedFreq === item.freq}
                onPress={() => setSelectedFreq(item.freq)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View className="bg-background-light dark:bg-background-dark px-6 py-4 border-t border-border-light dark:border-border-dark">
        <ProgressBar currentStep={5} totalSteps={8} className="mb-4" showLabel={false} />
        <Button variant="primary" size="lg" fullWidth onPress={() => {}}>
          Continue
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default TrainingFrequencyScreen;
