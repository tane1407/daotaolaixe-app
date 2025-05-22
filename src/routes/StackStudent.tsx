import { SCREEN_NAMES_STACK_STUDENT } from "@/shared/constants/ScreenNames";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MainBottomTabStudent } from "./MainBottomTabStudent";
import {SubjectDetailScreen} from '@/screens/RoleStudent/SubjectDetail/SubjectDetailScreen';

const Stack = createNativeStackNavigator();

export const StackStudent = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.SubjectDetailScreen}
        component={SubjectDetailScreen}
      />
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.MainBottomTab}
        component={MainBottomTabStudent}
      />
    </Stack.Navigator>
  );
};
 