import { SCREEN_NAMES_STACK_TEACHER } from "@/shared/constants/ScreenNames";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MainBottomTabTeacher } from "./MainBottomTabTeacher";
import {GroupDetailScreen} from '@/screens/RoleTeacher/PracticeGroup_GroupDetail/GroupDetailScreen'


const Stack = createNativeStackNavigator();

export const StackTeacher = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={SCREEN_NAMES_STACK_TEACHER.MainBottomTab}
        component={GroupDetailScreen}
      />

      {/* <Stack.Screen
        name={SCREEN_NAMES_STACK_TEACHER.MainBottomTab}
        component={MainBottomTabTeacher}
      /> */}
      
    </Stack.Navigator>
  );
};