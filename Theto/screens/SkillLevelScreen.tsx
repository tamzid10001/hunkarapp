import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { Button, SelectionCard, ProgressBar, Header, HeadingXL } from '../components';

const skillLevels = [
  {
    level: 'Beginner',
    description: 'Just starting out',
    details: 'Learning basic ball control',
    icon: '⚽',
  },
  {
    level: 'Intermediate',
    description: 'Plays regularly',
    details: 'Comfortable with passing & shooting',
    icon: '🏃',
  },
  {
    level: 'Advanced',
    description: 'Competitive play experience',
    details: 'Strong tactical awareness',
    icon: '🏆',
  },
];

const SkillLevelScreen = () => {
  const [selectedSkill, setSelectedSkill] = useState('Beginner');

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Header onBack={() => {}} />

        <View className="flex-1 px-6">
          <ProgressBar currentStep={2} totalSteps={8} className="mb-8" />

          <HeadingXL className="text-center mb-8">
            What's your current skill level?
          </HeadingXL>

          <View className="flex flex-col gap-3 mb-6">
            {skillLevels.map((skill) => (
              <SelectionCard
                key={skill.level}
                title={skill.level}
                description={skill.description}
                details={skill.details}
                icon={<Text className="text-2xl">{skill.icon}</Text>}
                selected={selectedSkill === skill.level}
                onPress={() => setSelectedSkill(skill.level)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View className="bg-background-light dark:bg-background-dark px-6 py-4 border-t border-border-light dark:border-border-dark">
        <Button variant="primary" size="lg" fullWidth onPress={() => {}}>
          Continue
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default SkillLevelScreen;
