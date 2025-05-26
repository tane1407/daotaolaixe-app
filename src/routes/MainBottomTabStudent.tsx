import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import { SCREEN_NAMES_STACK_STUDENT} from '../shared/constants/ScreenNames';
import MyTabBarView from './components/tabbar_view';
import { TabAcademicProgressActiveIcon, TabAcademicProgressIcon, TabAcademicScheduleActiveIcon, TabAcademicScheduleIcon, TabAccountActiveIcon, TabAccountIcon, TabHomeActiveIcon, TabHomeIcon } from '@/assets';
import { HomeScreen } from '@/screens/RoleStudent/Home/HomeScreen';
import { AcademicProgressScreen } from '@/screens/RoleStudent/AcademicProgress/AcademicProgressScreen';
import { AccountScreen } from '@/screens/RoleStudent/Account/AccountScreen';
import { AcademicScheduleScreen } from '@/screens/RoleStudent/AcademicSchedule/AcademicScheduleScreen';


const Tab = createBottomTabNavigator();

export const MainBottomTabStudent = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => {
        return <MyTabBarView {...props} />;
      }}>
  
       <Tab.Screen
        name={SCREEN_NAMES_STACK_STUDENT.Home}
        component={HomeScreen}
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({focused}) => {
            if(focused) {
              return (
                <TabHomeActiveIcon />
              )
            }
            
            return (
              <TabHomeIcon  />
            )
          },
        }}
      />
      
    
      <Tab.Screen
        name={SCREEN_NAMES_STACK_STUDENT.AcademicSchedule}
        component={AcademicScheduleScreen}
        options={{
          title: 'Lịch đào tạo',
          tabBarIcon: ({focused}) => {
            if(focused) {
              return (
                <TabAcademicScheduleActiveIcon />
              )
            }
            return (
              <TabAcademicScheduleIcon />
            );
          },
        }}
      />

      <Tab.Screen
        name={SCREEN_NAMES_STACK_STUDENT.AcademicProgress}
        component={AcademicProgressScreen}
        options={{
          title: 'Quá trình học tập',
          tabBarIcon: ({focused}) => {
            if(focused){
              return (
              <TabAcademicProgressActiveIcon />
              )
            }
            return (
              <TabAcademicProgressIcon  />
            );
          },
        }}
      />

      <Tab.Screen
        name={SCREEN_NAMES_STACK_STUDENT.Account}
        component={AccountScreen}
        options={{
          title: 'Tài khoản',
          tabBarIcon: ({focused}) => {
            if(focused) {
              return (
                <TabAccountActiveIcon />
              )
            }
            return (
              <TabAccountIcon  />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};
