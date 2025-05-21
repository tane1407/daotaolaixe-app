import { LoginScreen } from "@/screens/Authentication/LoginScreen";
import { QuestionDetail } from "@/screens/RoleStudent/QuestionDetail/QuestionDetailScreen";
import { SCREEN_NAMES_STACK_AUTH } from "@/shared/constants/ScreenNames";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export const StackAuth = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={SCREEN_NAMES_STACK_AUTH.Login}
        component={QuestionDetail}
      />
    
    </Stack.Navigator>
  );
};
