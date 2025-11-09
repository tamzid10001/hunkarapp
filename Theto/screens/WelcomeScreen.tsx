import React from 'react';
import { View, TouchableOpacity, ImageBackground, SafeAreaView } from 'react-native';
import { Button, HeadingXL, BodyMedium, BodySmall } from '../components';

const WelcomeScreen = () => {
  return (
    <ImageBackground
      source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9rMqA8Bf3S661FnB6DrXbmt3OEbEAJKwQYJ5Q2pupQ3SL1Hj3EE2LNwYLpQHciZPMg76PREqCRKH3hqZd8aIj-EUIDntJHauhLL57UMqFqMs5uezjvWwhp2L2kjhx9AgTLRLtnn-URXHA3v4mu051x27uJxScd9PZ_HPQkuxMT24j9ZCN6-nUpVgnU6kj0hZtujDFsB0LcHGZffctRP_wbSLuL23iWJqHF-w_SuhnatfFa3vNuD7WRRjyfOeOwIPtuIewwQ3FgMI' }}
      className="flex-1"
      resizeMode="cover"
    >
      <View className="flex-1 bg-gradient-to-b from-black/40 via-black/50 to-black/70">
        <SafeAreaView className="flex-1">
          <View className="flex-1 flex-col">
            {/* Header with Skip */}
            <View className="flex-row justify-end px-6 pt-4">
              <TouchableOpacity className="px-4 py-2 rounded-lg active:bg-white/10">
                <BodyMedium className="text-white font-semibold">Skip</BodyMedium>
              </TouchableOpacity>
            </View>

            {/* Content */}
            <View className="flex-grow justify-end pb-8">
              <View className="mx-6 mb-6 rounded-3xl border border-white/20 bg-black/40 p-8 backdrop-blur-xl shadow-2xl">
                <HeadingXL className="text-white text-center mb-3">
                  Master Football Skills with AI
                </HeadingXL>
                <BodyMedium className="text-white/90 text-center mb-8">
                  Get instant feedback on your technique and accelerate your progress
                </BodyMedium>

                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onPress={() => {}}
                  className="mb-3"
                >
                  Start Your Journey
                </Button>

                <TouchableOpacity className="mt-2 py-3 active:opacity-70">
                  <BodyMedium className="text-white text-center font-semibold">
                    Already have an account? <BodyMedium className="text-primary">Sign In</BodyMedium>
                  </BodyMedium>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
};

export default WelcomeScreen;
