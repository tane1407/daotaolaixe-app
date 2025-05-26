import { SCREEN_NAMES_STACK_STUDENT } from "@/shared/constants/ScreenNames";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MainBottomTabStudent } from "./MainBottomTabStudent";
import {QandADetailScreen} from '@/screens/RoleStudent/QandADetail/QandADetailScreen';

const Stack = createNativeStackNavigator();

export const StackStudent = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.QandADetail}
        component={QandADetailScreen}
      />
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.MainBottomTab}
        component={MainBottomTabStudent}
      />
    </Stack.Navigator>
  );
};
