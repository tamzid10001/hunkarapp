import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const skillLevels = [
  {
    level: 'Beginner',
    description: 'Just starting out',
    details: 'Learning basic ball control',
    icon: 'sports_soccer',
  },
  {
    level: 'Intermediate',
    description: 'Plays regularly',
    details: 'Comfortable with passing & shooting',
    icon: 'directions_run',
  },
  {
    level: 'Advanced',
    description: 'Competitive play experience',
    details: 'Strong tactical awareness',
    icon: 'emoji_events',
  },
];

const SkillLevelScreen = () => {
  const [selectedSkill, setSelectedSkill] = useState('Beginner');

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView>
        <View className="p-4">
          <TouchableOpacity>
            <Text className="text-zinc-500 dark:text-zinc-400 text-2xl">←</Text>
          </TouchableOpacity>
        </View>

        <View className="flex-1 px-4">
          <View className="flex flex-col gap-3">
            <Text className="text-zinc-600 dark:text-zinc-400 text-sm font-normal">Step 2 of 8</Text>
            <View className="w-full rounded-full bg-zinc-200 dark:bg-zinc-800 h-2">
              <View className="h-2 rounded-full bg-primary" style={{ width: '25%' }} />
            </View>
          </View>

          <Text className="text-zinc-900 dark:text-white tracking-tight text-3xl font-bold text-center pb-6 pt-8">
            What's your current skill level?
          </Text>

          <View className="flex flex-col gap-4">
            {skillLevels.map((skill) => (
              <TouchableOpacity
                key={skill.level}
                onPress={() => setSelectedSkill(skill.level)}
                className={`skill-card flex w-full cursor-pointer gap-4 rounded-lg border-2 p-4 justify-between ${
                  selectedSkill === skill.level ? 'border-primary' : 'border-zinc-200 dark:border-zinc-800'
                } bg-zinc-100/50 dark:bg-zinc-900/50`}
              >
                <View className="flex-row items-start gap-4">
                  <View className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${
                    selectedSkill === skill.level ? 'bg-primary/20 text-primary' : 'bg-blue-500/10 text-blue-500'
                  }`}>
                    <Text>{skill.icon}</Text>
                  </View>
                  <View className="flex-1 flex-col justify-center gap-1">
                    <Text className="text-zinc-900 dark:text-white text-base font-medium">{skill.level}</Text>
                    <Text className="text-zinc-600 dark:text-zinc-400 text-sm font-normal">{skill.description}</Text>
                    <Text className="text-zinc-600 dark:text-zinc-400 text-sm font-normal">{skill.details}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
      <View className="sticky bottom-0 w-full bg-background-light dark:bg-background-dark p-4 pt-6">
        <TouchableOpacity className="w-full rounded-lg bg-primary py-4 items-center">
          <Text className="text-base font-bold text-background-dark">Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SkillLevelScreen;
