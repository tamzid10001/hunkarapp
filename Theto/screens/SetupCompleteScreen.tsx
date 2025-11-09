import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { Button, HeadingXL, BodyMedium, BodySmall } from '../components';

const features = [
  { name: 'Record', description: 'Capture your technique', icon: '📹' },
  { name: 'Progress', description: 'Track improvement over time', icon: '📊' },
  { name: 'Settings', description: 'Customize your experience', icon: '⚙️' },
];

const SetupCompleteScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1 justify-center px-6">
        {/* Success Icon */}
        <View className="items-center mb-8">
          <View className="w-24 h-24 rounded-3xl bg-primary/10 items-center justify-center mb-6">
            <Text className="text-6xl">🎉</Text>
          </View>
          <HeadingXL className="text-center mb-3">You're all set!</HeadingXL>
          <BodyMedium className="text-center text-text-secondary-light dark:text-text-secondary-dark">
            Your personalized training plan is ready
          </BodyMedium>
        </View>

        {/* Feature Cards */}
        <View className="gap-3 mb-8">
          {features.map((feature) => (
            <View
              key={feature.name}
              className="flex-row items-center gap-4 rounded-xl bg-surface-light dark:bg-surface-dark p-4 border border-border-light dark:border-border-dark"
            >
              <View className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Text className="text-3xl">{feature.icon}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-body-md font-bold text-text-primary-light dark:text-text-primary-dark">
                  {feature.name}
                </Text>
                <BodySmall className="text-text-secondary-light dark:text-text-secondary-dark">
                  {feature.description}
                </BodySmall>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className="px-6 pb-8">
        <Button variant="primary" size="lg" fullWidth onPress={() => {}}>
          Start Training
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default SetupCompleteScreen;
