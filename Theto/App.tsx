import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from './screens/WelcomeScreen';
import CreateAccountScreen from './screens/CreateAccountScreen';
import SelectPositionScreen from './screens/SelectPositionScreen';
import SkillLevelScreen from './screens/SkillLevelScreen';
import AgeSelectionScreen from './screens/AgeSelectionScreen';
import GoalsSelectionScreen from './screens/GoalsSelectionScreen';
import TrainingFrequencyScreen from './screens/TrainingFrequencyScreen';
import CameraPermissionScreen from './screens/CameraPermissionScreen';
import NotificationPermissionScreen from './screens/NotificationsPermissionScreen';
import ReferralCodeScreen from './screens/ReferralCodeScreen';
import CreatingPlanScreen from './screens/CreatingPlanScreen';
import SetupCompleteScreen from './screens/SetupCompleteScreen';

const Stack = createNativeStackNavigator();

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="CreateAccount" component={CreateAccountScreen} />
        <Stack.Screen name="SelectPosition" component={SelectPositionScreen} />
        <Stack.Screen name="SkillLevel" component={SkillLevelScreen} />
        <Stack.Screen name="AgeSelection" component={AgeSelectionScreen} />
        <Stack.Screen name="GoalsSelection" component={GoalsSelectionScreen} />
        <Stack.Screen name="TrainingFrequency" component={TrainingFrequencyScreen} />
        <Stack.Screen name="CameraPermission" component={CameraPermissionScreen} />
        <Stack.Screen name="NotificationPermission" component={NotificationPermissionScreen} />
        <Stack.Screen name="ReferralCode" component={ReferralCodeScreen} />
        <Stack.Screen name="CreatingPlan" component={CreatingPlanScreen} />
        <Stack.Screen name="SetupComplete" component={SetupCompleteScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
