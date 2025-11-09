import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { Button, HeadingXL, BodyMedium, BodySmall } from '../components';

const benefits = [
  {
    title: 'Daily reminders',
    description: 'Stay on track with your personalized training schedule',
    icon: '📅',
  },
  {
    title: 'Achievement celebrations',
    description: 'Get notified when you hit new milestones',
    icon: '🎯',
  },
  {
    title: 'Progress updates',
    description: 'Weekly summaries of your improvement',
    icon: '📊',
  },
];

const NotificationsPermissionScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1 px-6">
        {/* Progress Dots */}
        <View className="flex flex-row items-center justify-center gap-2 py-6">
          {[...Array(8)].map((_, i) => (
            <View
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === 6 ? 'bg-primary w-6' : i < 6 ? 'bg-primary/40' : 'bg-border-light dark:bg-border-dark'
              }`}
            />
          ))}
        </View>

        {/* Icon */}
        <View className="items-center py-8">
          <View className="w-32 h-32 items-center justify-center rounded-3xl bg-primary/10">
            <View className="w-24 h-24 items-center justify-center rounded-2xl bg-primary/20">
              <Text className="text-6xl">🔔</Text>
            </View>
          </View>
        </View>

        {/* Headline */}
        <HeadingXL className="text-center mb-3">Never miss a training day</HeadingXL>
        <BodyMedium className="text-center px-4 mb-8 text-text-secondary-light dark:text-text-secondary-dark">
          Enable notifications to get the most out of your AI coach
        </BodyMedium>

        {/* Benefits List */}
        <View className="gap-3 mb-6">
          {benefits.map((benefit, index) => (
            <View
              key={index}
              className="flex-row items-start gap-4 rounded-xl bg-surface-light dark:bg-surface-dark p-4 border border-border-light dark:border-border-dark"
            >
              <View className="flex items-center justify-center rounded-xl bg-primary/10 shrink-0 size-12">
                <Text className="text-2xl">{benefit.icon}</Text>
              </View>
              <View className="flex-1">
                <BodyMedium className="font-semibold mb-1">{benefit.title}</BodyMedium>
                <BodySmall className="text-text-secondary-light dark:text-text-secondary-dark">
                  {benefit.description}
                </BodySmall>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* CTA */}
      <View className="px-6 pb-8 gap-3">
        <Button variant="primary" size="lg" fullWidth onPress={() => {}}>
          Enable Notifications
        </Button>
        <Button variant="ghost" size="lg" fullWidth onPress={() => {}}>
          Maybe later
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default NotificationsPermissionScreen;
