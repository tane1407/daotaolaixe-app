import { SCREEN_NAMES_STACK_STUDENT } from "@/shared/constants/ScreenNames";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MainBottomTabStudent } from "./MainBottomTabStudent";

const Stack = createNativeStackNavigator();

export const StackStudent = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.MainBottomTab}
        component={MainBottomTabStudent}
      />
    </Stack.Navigator>
  );
};
