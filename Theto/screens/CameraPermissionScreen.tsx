import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Image } from 'react-native';

const CameraPermissionScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1 flex-col px-4">
        {/* Progress Bar */}
        <View className="flex-col gap-3 py-4">
          <Text className="text-slate-600 dark:text-slate-400 text-sm font-normal text-right">7/8</Text>
          <View className="rounded bg-primary/20 h-2">
            <View className="h-2 rounded bg-primary" style={{ width: '88%' }} />
          </View>
        </View>

        {/* Headline */}
        <Text className="text-slate-900 dark:text-white tracking-light text-3xl font-bold text-center pb-3 pt-6">
          Record your technique
        </Text>

        {/* Image */}
        <View className="relative flex-1 justify-center items-center py-3">
          <View className="relative w-full max-w-xs aspect-[9/19.5] bg-slate-900 dark:bg-black rounded-xl border-4 border-slate-700 dark:border-slate-800 p-2 overflow-hidden shadow-2xl">
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2UvrgJ6dmYg-EpaBxiKXy44XJLcRueo8Q1GwqhdSm_ru0HXguU7UlxVNs7gzUluzCRo0vo7-ifdcLNeijKB-8ZKF6on6Kwes_JQx-IiChzoFzbni1efGm-K4YBnTnr4g6-FEwrj8AYBOMTkhEu58Z4NXdFSlIn0F9LxJ6JhmziitZiKgO40FxhdDVPYRhtRv6W6U2LVsfem8SpI6nPF1UtFlV4Q2tUnA2ZaSk12LbTJHECBkP6M2StxAoBoQDCg_iybv0vsp9lXg' }}
              className="w-full h-full rounded-md"
              resizeMode="cover"
            />
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDO1M6EpFeKENn1NjL8dmSd1wViQJYvFVss-7BiDFUBw521L_vCNcjtgJfLymk6y_sV8pJVo79R33d1-Xkj82eievdCyQRpyt3Us6GYkrXDIfiCn6rLcqYm30ANKTwmpYB_C_bNUb6cqn3FijaEZf6XgYqRpxM0HsR4lLTccxt10wLn2onI8ZG7BBw2IsZ1FLbBYX7ioSXqWNogbkBLDoQYmO-iXBASar15VH4rHhXW0h6fUnJRJJsj1GFG1iKD_fxA3dJp4D3B6AI' }}
              className="absolute inset-0 w-full h-full object-contain mix-blend-screen opacity-90"
              resizeMode="contain"
            />
          </View>
        </View>

        {/* List Items */}
        <View className="flex-col gap-2 py-6">
          <View className="flex-row items-center gap-4 py-2">
            <View className="text-primary flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-12">
              <Text>Icon</Text>
            </View>
            <View>
              <Text className="text-slate-900 dark:text-white text-base font-medium">AI analyzes your form</Text>
              <Text className="text-slate-600 dark:text-slate-400 text-sm">Our AI analyzes your movements to provide precise feedback.</Text>
            </View>
          </View>
          {/* ... other list items */}
        </View>

        {/* CTA */}
        <View className="flex-col items-center gap-3 pt-4 pb-8">
          <TouchableOpacity className="relative flex items-center justify-center w-full h-14 px-8 font-bold text-center text-black bg-primary rounded-full">
            <Text>Allow Camera Access</Text>
          </TouchableOpacity>
          <Text className="text-slate-600 dark:text-slate-500 text-xs font-normal">Required for core features</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CameraPermissionScreen;
