import {SCREEN_NAMES_STACK_MANAGEMENT} from '@/shared/constants/ScreenNames';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {MainBottomTabManagement} from './MainBottomTabManagement';

const Stack = createNativeStackNavigator();

export const StackManagement = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={SCREEN_NAMES_STACK_MANAGEMENT.MainBottomTab}
        component={MainBottomTabManagement}
      />
    </Stack.Navigator>
  );
};
