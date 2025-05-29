import {SCREEN_NAMES_STACK_STUDENT} from '@/shared/constants/ScreenNames';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {MainBottomTabStudent} from './MainBottomTabStudent';
import {SubjectDetailScreen} from '@/screens/RoleStudent/SubjectDetail/SubjectDetailScreen';
import SurveyScreen from '@/screens/RoleStudent/Survey/SurveyScreen';
import {QandADetailScreen} from '@/screens/RoleStudent/QandADetail/QandADetailScreen';
import {AbsentNotificationScreen} from '@/screens/RoleStudent/AbsentNotification/AbsentNotificationScreen';
import NotificationScreen from '@/screens/RoleStudent/Notification/NotificationScreen';
import {QandAScreen} from '@/screens/RoleStudent/QandA/QandAScreen';
import NotificationDetailScreen from '@/screens/RoleStudent/Notification/NotificationDetailScreen';


const Stack = createNativeStackNavigator();

export const StackStudent = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      {/* <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.MainBottomTab}
        component={MainBottomTabStudent}
      />
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.SubjectDetailScreen}
        component={SubjectDetailScreen}
      />
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.Survey}
        component={SurveyScreen}
      />
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.QandADetail}
        component={QandADetailScreen}
      />
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.AbsentNotification}
        component={AbsentNotificationScreen}
      /> */}
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.Notification}
        component={NotificationScreen}
      />
      <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.NotificationDetail}
        component={NotificationDetailScreen}
      />
      {/* <Stack.Screen
        name={SCREEN_NAMES_STACK_STUDENT.QandA}
        component={QandAScreen}
      /> */}
    </Stack.Navigator>
  );
};
