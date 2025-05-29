import {SCREEN_NAMES_STACK_TEACHER} from '@/shared/constants/ScreenNames';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {MainBottomTabTeacher} from './MainBottomTabTeacher';
import {PracticeScreen} from '@/screens/RoleTeacher/Pratice/PracticeScreen';
import { DetailGroupPracticeScreen } from '@/screens/RoleTeacher/DetailPracticeGroup/DetailGroupPracticeScreen';

const Stack = createNativeStackNavigator();

export const StackTeacher = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={SCREEN_NAMES_STACK_TEACHER.MainBottomTab}
        component={MainBottomTabTeacher}
      />
      <Stack.Screen
        name={SCREEN_NAMES_STACK_TEACHER.Practice}
        component={PracticeScreen}
      />
      <Stack.Screen
        name={SCREEN_NAMES_STACK_TEACHER.DetailPracticeGroup}
        component={DetailGroupPracticeScreen}
      />
    </Stack.Navigator>
  );
};
