import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SCREEN_NAMES_STACK_TEACHER} from '../shared/constants/ScreenNames';
import MyTabBarView from './components/tabbar_view';
import {
  TabAcademicProgressActiveIcon,
  TabAcademicProgressIcon,
  TabAccountActiveIcon,
  TabAccountIcon,
  TabHomeActiveIcon,
  TabHomeIcon,
} from '@/assets';
import {HomeScreen} from '@/screens/RoleTeacher/Home/HomeScreen';
import { AccountScreen } from '@/screens/RoleTeacher/Account/AccountScreen';
import { TrainingProgressScreen } from '@/screens/RoleTeacher/TrainingProgress/TrainingProgressScreen';

const Tab = createBottomTabNavigator();

export const MainBottomTabTeacher = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => {
        return <MyTabBarView {...props} />;
      }}>
      <Tab.Screen
        name={SCREEN_NAMES_STACK_TEACHER.Home}
        component={HomeScreen}
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({focused}) => {
            if (focused) {
              return <TabHomeActiveIcon />;
            }

            return <TabHomeIcon />;
          },
        }}
      />
      <Tab.Screen
        name={SCREEN_NAMES_STACK_TEACHER.TrainingProgress}
        component={TrainingProgressScreen}
        options={{
          title: 'Quá trình đào tạo',
          tabBarIcon: ({focused}) => {
            if (focused) {
              return <TabAcademicProgressActiveIcon />;
            }
            return <TabAcademicProgressIcon />;
          },
        }}
      />
      <Tab.Screen
        name={SCREEN_NAMES_STACK_TEACHER.Account}
        component={AccountScreen}
        options={{
          title: 'Tài khoản',
          tabBarIcon: ({focused}) => {
            if (focused) {
              return <TabAccountActiveIcon />;
            }
            return <TabAccountIcon />;
          },
        }}
      />
    </Tab.Navigator>
  );
};
