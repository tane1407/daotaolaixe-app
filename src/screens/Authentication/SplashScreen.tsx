import {imgs} from '@/assets';
import { Expand } from '@/components/expand';
import { moderateVertical } from '@/utils/responsive';
import {Image, ImageBackground, StatusBar, StyleSheet} from 'react-native';

export const SplashScreen = () => {
  return (
    <Expand>
      <StatusBar
        barStyle={'dark-content'}
        translucent
        backgroundColor={'transparent'}
        hidden={false}
      />
      <ImageBackground
        source={imgs.splash}
        style={styles.bgr}
        resizeMode="stretch">
        <Image source={imgs.logoApp} style={styles.logoApp} resizeMode='contain'/>
      </ImageBackground>
    </Expand>
  );
};

const styles = StyleSheet.create({
  bgr: {
    flex: 1, alignItems: 'center', justifyContent: 'center'
  },
  logoApp: {width: '100%', height: moderateVertical(200)}
})