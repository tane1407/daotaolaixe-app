import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MyTabBarView from './components/tabbar_view';
import {
  TabHomeIcon,
  TabHomeActiveIcon,
  TabAccountIcon,
  TabAccountActiveIcon,
  TabStatisticsActiveIcon,
  TabStatisticsIcon,
  TabQAndAActiveIcon,
  TabQAndAIcon,
  TabSurveyActiveIcon,
  TabSurveyIcon,
} from '@/assets';
import {StatisticsScreen} from '@/screens/RoleManagement/Statistics/StatisticsScreen';
import {QAndAScreen} from '@/screens/RoleManagement/QAndA/QAndAScreen';
import {SurveyScreen} from '@/screens/RoleManagement/Survey/SurveyScreen';
import {AccountScreen} from '@/screens/RoleManagement/Account/AccountScreen';
import {SCREEN_NAMES_STACK_MANAGEMENT} from '@/shared/constants/ScreenNames';

const Tab = createBottomTabNavigator();

export const MainBottomTabManagement = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => {
        return <MyTabBarView {...props} />;
      }}>
      <Tab.Screen
        name={SCREEN_NAMES_STACK_MANAGEMENT.Statistics}
        component={StatisticsScreen}
        options={{
          title: 'Thống kê',
          tabBarIcon: ({focused}) => {
            return focused ? (
              <TabStatisticsActiveIcon />
            ) : (
              <TabStatisticsIcon />
            );
          },
        }}
      />
      <Tab.Screen
        name={SCREEN_NAMES_STACK_MANAGEMENT.QAndA}
        component={QAndAScreen}
        options={{
          title: 'Hỏi đáp',
          tabBarIcon: ({focused}) => {
            return focused ? <TabQAndAActiveIcon /> : <TabQAndAIcon />;
          },
        }}
      />
      <Tab.Screen
        name={SCREEN_NAMES_STACK_MANAGEMENT.Survey}
        component={SurveyScreen}
        options={{
          title: 'Khảo sát',
          tabBarIcon: ({focused}) => {
            return focused ? <TabSurveyActiveIcon /> : <TabSurveyIcon />;
          },
        }}
      />
      <Tab.Screen
        name={SCREEN_NAMES_STACK_MANAGEMENT.Account}
        component={AccountScreen}
        options={{
          title: 'Tài khoản',
          tabBarIcon: ({focused}) => {
            return focused ? <TabAccountActiveIcon /> : <TabAccountIcon />;
          },
        }}
      />
    </Tab.Navigator>
  );
};
