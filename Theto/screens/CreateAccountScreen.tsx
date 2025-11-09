import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const CreateAccountScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 justify-center">
          {/* Progress Bar */}
          <View className="p-4 w-full max-w-md mx-auto">
            <Text className="text-[#1C1C1E] dark:text-gray-300 text-sm font-medium leading-normal mb-1">Step 8 of 8</Text>
            <View className="rounded-full bg-[#E0E0E0] dark:bg-gray-700 h-1">
              <View className="h-1 rounded-full bg-primary" style={{ width: '100%' }}></View>
            </View>
          </View>

          {/* Headline */}
          <View className="px-4 text-center pb-6 pt-10">
            <Text className="text-[#1C1C1E] dark:text-white tracking-tight text-3xl font-bold leading-tight">Create your account</Text>
          </View>

          {/* Social Sign-in Buttons */}
          <View className="flex-1 gap-4 max-w-md mx-auto w-full items-stretch px-4 py-3">
            <TouchableOpacity className="flex-row min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-black text-white text-base font-bold w-full gap-2">
              {/* Apple Icon Placeholder */}
              <View className="w-5 h-5 bg-white rounded-sm" />
              <Text className="text-white font-bold">Sign in with Apple</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-row min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-white dark:bg-gray-200 text-[#1C1C1E] text-base font-bold w-full gap-2 border border-[#E0E0E0]">
              {/* Google Icon Placeholder */}
              <View className="w-5 h-5 bg-red-500 rounded-full" />
              <Text className="text-[#1C1C1E] font-bold">Sign in with Google</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View className="px-4 text-center py-3 flex-row items-center max-w-md mx-auto w-full">
            <View className="flex-grow border-t border-[#E0E0E0] dark:border-gray-700" />
            <Text className="text-[#8A8A8E] dark:text-gray-400 text-sm font-normal leading-normal px-4">OR</Text>
            <View className="flex-grow border-t border-[#E0E0E0] dark:border-gray-700" />
          </View>

          {/* Sign up with Email */}
          <View className="px-4 text-center py-3">
            <TouchableOpacity>
              <Text className="text-[#1C1C1E] dark:text-white text-base font-bold leading-normal underline">Sign up with Email</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View className="px-4 pb-8 pt-4 text-center">
          <Text className="text-[#8A8A8E] dark:text-gray-400 text-xs font-normal leading-relaxed max-w-xs mx-auto">
            By creating an account, you agree to our{' '}
            <Text className="font-medium text-[#1C1C1E] dark:text-gray-300 underline">Terms of Service</Text> and{' '}
            <Text className="font-medium text-[#1C1C1E] dark:text-gray-300 underline">Privacy Policy</Text>.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreateAccountScreen;
