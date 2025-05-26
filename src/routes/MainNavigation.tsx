import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StatusBar} from 'react-native';
import {useEffect, useState} from 'react';
import {navigationRef} from './hook/navigationRef';
import {StackAuth} from './StackAuth';
import {StackStudent} from './StackStudent';
import {StackTeacher} from './StackTeacher';
import {StackManagement} from './StackManagement';
import {useAppSelector} from '@/hooks/useRedux';
import { SplashScreen } from '@/screens/Authentication/SplashScreen';

const Stack = createNativeStackNavigator();

export const MainNavigation = () => {
  // const {role} = useAppSelector(state => state.role);
  // const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // useEffect(() => {
  //   setTimeout(() => setIsCheckingAuth(false), 3000);
  // }, []);

  // if (isCheckingAuth) {
  //   return <SplashScreen />;
  // }

  return (
    <NavigationContainer ref={navigationRef}>
      <StatusBar
        barStyle={'dark-content'}
        translucent
        backgroundColor={'transparent'}
        hidden={false}
      />
      <StackStudent />
      {/* {role == null ? (
        <StackAuth />
      ) : role?.value == 1 ? (
        <StackTeacher />
      ) : role?.value == 2 ? (
        <StackStudent />
      ) : role?.value == 3 ? (
        <StackManagement />
      ) : <></>} */}
    </NavigationContainer>
  );
};
