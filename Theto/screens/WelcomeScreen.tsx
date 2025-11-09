import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground, SafeAreaView } from 'react-native';

const WelcomeScreen = () => {
  return (
    <ImageBackground
      source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9rMqA8Bf3S661FnB6DrXbmt3OEbEAJKwQYJ5Q2pupQ3SL1Hj3EE2LNwYLpQHciZPMg76PREqCRKH3hqZd8aIj-EUIDntJHauhLL57UMqFqMs5uezjvWwhp2L2kjhx9AgTLRLtnn-URXHA3v4mu051x27uJxScd9PZ_HPQkuxMT24j9ZCN6-nUpVgnU6kj0hZtujDFsB0LcHGZffctRP_wbSLuL23iWJqHF-w_SuhnatfFa3vNuD7WRRjyfOeOwIPtuIewwQ3FgMI' }}
      className="flex-1"
    >
      <View className="flex-1 bg-black/50">
        <SafeAreaView className="flex-1">
          <View className="flex-1 flex-col">
            <View className="flex-row justify-end p-4">
              <TouchableOpacity>
                <Text className="text-white text-base font-bold">Skip</Text>
              </TouchableOpacity>
            </View>

            <View className="flex-grow justify-end">
              <View className="mx-4 mb-6 rounded-xl border border-white/10 bg-black/30 p-6 backdrop-blur-xl">
                <Text className="text-white text-3xl font-bold text-center tracking-tight">Master Football Skills with AI</Text>
                <Text className="text-white/80 text-base text-center pt-2 pb-6">Get instant feedback on your technique</Text>

                <TouchableOpacity className="bg-primary rounded-full h-12 justify-center items-center">
                  <Text className="text-background-dark text-base font-bold">Start Your Journey</Text>
                </TouchableOpacity>

                <TouchableOpacity className="mt-4">
                  <Text className="text-white text-base text-center underline">Sign In</Text>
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
