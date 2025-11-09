import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';

const ReferralCodeScreen = () => {
  const [code, setCode] = useState('FRIEND-23');
  const [isValid, setIsValid] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-background-dark">
      <View className="flex-1 justify-center items-center text-center p-6">
        <View className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-success-bg">
          <Text className="text-5xl text-success-text">🎁</Text>
        </View>

        <Text className="text-3xl font-bold tracking-tight text-white mb-4">
          Do you have a referral code?
        </Text>

        <View className="w-full max-w-sm mb-2">
          <TextInput
            className="w-full h-14 rounded-lg border-2 border-success-border bg-transparent text-center text-lg font-bold uppercase tracking-widest text-white placeholder-white/50 focus:border-primary focus:ring-primary"
            maxLength={10}
            placeholder="FRIEND-CODE"
            value={code}
            onChangeText={setCode}
          />
        </View>

        {isValid && (
          <View className="flex-row items-center justify-center text-success-text mb-12">
            <Text className="text-xl mr-1.5">✓</Text>
            <Text className="text-sm font-medium">Valid! You'll get 1 free month</Text>
          </View>
        )}
      </View>
      <View className="pb-6">
        <TouchableOpacity>
          <Text className="block w-full text-center text-base font-bold text-white underline">
            Skip this step
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ReferralCodeScreen;
