import React, { useState } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { Input, Button, HeadingXL, BodyMedium } from '../components';

const ReferralCodeScreen = () => {
  const [code, setCode] = useState('FRIEND-23');
  const [isValid, setIsValid] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1 justify-center items-center px-6">
        {/* Gift Icon */}
        <View className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10">
          <Text className="text-6xl">🎁</Text>
        </View>

        <HeadingXL className="text-center mb-8">
          Do you have a referral code?
        </HeadingXL>

        <View className="w-full max-w-sm mb-4">
          <Input
            value={code}
            onChangeText={setCode}
            placeholder="FRIEND-CODE"
            maxLength={10}
            className="text-center text-lg font-bold uppercase tracking-widest"
          />
        </View>

        {isValid && (
          <View className="flex-row items-center justify-center mb-12 bg-success-bg dark:bg-success-bg-dark px-4 py-3 rounded-xl">
            <Text className="text-xl mr-2 text-success-text dark:text-success-text-dark">✓</Text>
            <BodyMedium className="text-success-text dark:text-success-text-dark font-semibold">
              Valid! You'll get 1 free month
            </BodyMedium>
          </View>
        )}

        <Button variant="primary" size="lg" fullWidth className="max-w-sm" onPress={() => {}}>
          Apply Code
        </Button>
      </View>

      <View className="px-6 pb-6">
        <Button variant="ghost" size="lg" fullWidth onPress={() => {}}>
          Skip this step
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default ReferralCodeScreen;
