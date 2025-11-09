import React, { useState } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { Button, Header, ProgressBar, HeadingXL, BodyMedium } from '../components';

const positions = [
  { id: 'FWD', name: 'Forward', emoji: '⚡' },
  { id: 'WING', name: 'Winger', emoji: '💨' },
  { id: 'MID', name: 'Midfielder', emoji: '⚙️' },
  { id: 'DEF', name: 'Defender', emoji: '🛡️' },
  { id: 'GK', name: 'Goalkeeper', emoji: '🧤' },
];

const SelectPositionScreen = () => {
  const [selectedPosition, setSelectedPosition] = useState('MID');

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1">
        <Header onBack={() => {}} />

        <View className="px-6">
          <ProgressBar currentStep={1} totalSteps={8} className="mb-8" />

          <HeadingXL className="text-center mb-2">What position do you play?</HeadingXL>
          <BodyMedium className="text-center mb-8 text-text-secondary-light dark:text-text-secondary-dark">
            We'll customize drills based on your role
          </BodyMedium>
        </View>

        {/* Pitch Visualization */}
        <View className="flex-1 items-center justify-center px-6 mb-6">
          <View className="w-full max-w-sm aspect-[3/4] rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-green-800/40 to-green-900/60 p-6 relative">
            {/* Pitch markings */}
            <View className="absolute inset-0 rounded-2xl overflow-hidden">
              <View className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/20" />
              <View className="absolute left-0 top-1/2 w-full h-px bg-white/20" />
            </View>

            {/* Position chips */}
            <View className="flex-1 justify-between py-8">
              {positions.map((pos, index) => (
                <View
                  key={pos.id}
                  className="items-center"
                  style={{
                    position: 'absolute',
                    top: index === 4 ? '5%' : index === 3 ? '25%' : index === 2 ? '50%' : index === 1 ? '70%' : '90%',
                    left: '50%',
                    transform: [{ translateX: -50 }],
                  }}
                >
                  <View
                    className={`px-6 py-3 rounded-full ${
                      selectedPosition === pos.id
                        ? 'bg-primary'
                        : 'bg-white/90 dark:bg-black/70'
                    }`}
                  >
                    <Text className={`text-sm font-bold ${
                      selectedPosition === pos.id
                        ? 'text-white'
                        : 'text-gray-800 dark:text-white'
                    }`}>
                      {pos.emoji} {pos.id}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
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

export default SelectPositionScreen;
