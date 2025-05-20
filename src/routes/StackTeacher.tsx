import { SCREEN_NAMES_STACK_TEACHER } from "@/shared/constants/ScreenNames";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MainBottomTabTeacher } from "./MainBottomTabTeacher";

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
    </Stack.Navigator>
  );
};