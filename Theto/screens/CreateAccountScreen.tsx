import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Button, ProgressBar, HeadingXL, BodySmall } from '../components';

const CreateAccountScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-center px-6">
          {/* Progress Bar */}
          <View className="w-full max-w-md mx-auto mb-8">
            <ProgressBar currentStep={8} totalSteps={8} />
          </View>

          {/* Headline */}
          <HeadingXL className="text-center mb-10">Create your account</HeadingXL>

          {/* Social Sign-in Buttons */}
          <View className="gap-3 max-w-md mx-auto w-full mb-6">
            <TouchableOpacity className="flex-row items-center justify-center rounded-xl h-14 px-5 bg-black dark:bg-white active:opacity-80 gap-3">
              <Text className="text-2xl">🍎</Text>
              <Text className="text-white dark:text-black font-bold text-body-md">Continue with Apple</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-row items-center justify-center rounded-xl h-14 px-5 bg-white dark:bg-surface-dark-elevated border-2 border-border-light dark:border-border-dark active:opacity-80 gap-3">
              <Text className="text-2xl">🌐</Text>
              <Text className="text-text-primary-light dark:text-text-primary-dark font-bold text-body-md">Continue with Google</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View className="flex-row items-center max-w-md mx-auto w-full my-6">
            <View className="flex-grow border-t border-border-light dark:border-border-dark" />
            <BodySmall className="px-4">OR</BodySmall>
            <View className="flex-grow border-t border-border-light dark:border-border-dark" />
          </View>

          {/* Sign up with Email */}
          <View className="max-w-md mx-auto w-full mb-6">
            <Button variant="outline" size="lg" fullWidth onPress={() => {}}>
              Sign up with Email
            </Button>
          </View>
        </View>

        {/* Footer */}
        <View className="px-6 pb-8 pt-4">
          <BodySmall className="text-center max-w-xs mx-auto leading-relaxed">
            By creating an account, you agree to our{' '}
            <Text className="font-semibold underline">Terms of Service</Text> and{' '}
            <Text className="font-semibold underline">Privacy Policy</Text>.
          </BodySmall>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreateAccountScreen;
