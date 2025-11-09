import React from 'react';
import { View, Text, SafeAreaView, Image, ScrollView } from 'react-native';
import { Button, ProgressBar, HeadingXL, BodyMedium, BodySmall } from '../components';

const features = [
  {
    title: 'AI analyzes your form',
    description: 'Get instant feedback on your technique',
    icon: '🤖',
  },
  {
    title: 'Track your progress',
    description: 'See improvement over time with visual stats',
    icon: '📈',
  },
  {
    title: 'Save your best moments',
    description: 'Build a library of your greatest plays',
    icon: '⭐',
  },
];

const CameraPermissionScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6">
          <ProgressBar currentStep={6} totalSteps={8} className="mb-8" />

          <HeadingXL className="text-center mb-6">Record your technique</HeadingXL>

          {/* Phone mockup */}
          <View className="items-center py-8">
            <View className="w-64 aspect-[9/16] bg-gray-900 dark:bg-black rounded-3xl border-4 border-gray-800 dark:border-gray-900 overflow-hidden shadow-2xl">
              <Image
                source={{
                  uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2UvrgJ6dmYg-EpaBxiKXy44XJLcRueo8Q1GwqhdSm_ru0HXguU7UlxVNs7gzUluzCRo0vo7-ifdcLNeijKB-8ZKF6on6Kwes_JQx-IiChzoFzbni1efGm-K4YBnTnr4g6-FEwrj8AYBOMTkhEu58Z4NXdFSlIn0F9LxJ6JhmziitZiKgO40FxhdDVPYRhtRv6W6U2LVsfem8SpI6nPF1UtFlV4Q2tUnA2ZaSk12LbTJHECBkP6M2StxAoBoQDCg_iybv0vsp9lXg',
                }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>
          </View>

          {/* Feature list */}
          <View className="gap-4 mb-6">
            {features.map((feature) => (
              <View key={feature.title} className="flex-row items-start gap-4">
                <View className="flex items-center justify-center rounded-xl bg-primary/10 shrink-0 size-12">
                  <Text className="text-2xl">{feature.icon}</Text>
                </View>
                <View className="flex-1">
                  <BodyMedium className="font-semibold mb-1">{feature.title}</BodyMedium>
                  <BodySmall className="text-text-secondary-light dark:text-text-secondary-dark">
                    {feature.description}
                  </BodySmall>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View className="px-6 py-4 border-t border-border-light dark:border-border-dark">
        <Button variant="primary" size="lg" fullWidth onPress={() => {}} className="mb-2">
          Allow Camera Access
        </Button>
        <BodySmall className="text-center text-text-tertiary-light dark:text-text-tertiary-dark">
          Required for core features
        </BodySmall>
      </View>
    </SafeAreaView>
  );
};

export default CameraPermissionScreen;
