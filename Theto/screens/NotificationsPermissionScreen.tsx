import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const NotificationPermissionScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="relative flex min-h-screen w-full flex-col p-6">
          {/* Progress Indicator */}
          <View className="flex w-full flex-row items-center justify-center gap-2 py-5">
            {[...Array(8)].map((_, i) => (
              <View key={i} className={`h-1.5 w-1.5 rounded-full ${i === 5 ? 'bg-primary' : 'bg-primary/30'}`} />
            ))}
          </View>

          {/* Icon */}
          <View className="flex justify-center py-8 items-center">
            <View className="flex size-32 items-center justify-center rounded-full bg-primary/10">
              <View className="flex size-24 items-center justify-center rounded-full bg-primary/20">
                <Text className="text-primary text-6xl">!</Text>
              </View>
            </View>
          </View>

          {/* Headline */}
          <Text className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold text-center pb-4 pt-6">
            Never miss a training day
          </Text>
          <Text className="text-slate-600 dark:text-slate-400 text-base text-center px-4 pb-8">
            Enable notifications to get the most out of your AI coach.
          </Text>

          {/* List Items */}
          <View className="flex flex-col gap-3 pb-8">
            <View className="flex-row items-center gap-4 rounded-lg bg-background-light dark:bg-zinc-900 p-4 shadow-md">
              <View className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-12">
                <Text>Icon</Text>
              </View>
              <View>
                <Text className="text-slate-900 dark:text-white text-base font-medium">Daily reminders</Text>
                <Text className="text-slate-500 dark:text-slate-400 text-sm">Stay on track with your personalized training schedule.</Text>
              </View>
            </View>
            {/* ... other list items */}
          </View>

          <View className="flex-grow" />

          {/* CTA */}
          <View className="flex flex-col items-center gap-4 py-4">
            <TouchableOpacity className="flex h-14 w-full items-center justify-center rounded-full bg-primary px-6">
              <Text className="text-base font-bold text-background-dark">Enable Notifications</Text>
            </TouchableOpacity>
            <TouchableOpacity className="h-14 w-full rounded-full items-center justify-center">
              <Text className="text-base font-medium text-slate-500 dark:text-slate-400">Maybe later</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationPermissionScreen;
