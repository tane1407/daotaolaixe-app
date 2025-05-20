import {imgs, PasswordIcon, TabAccountIcon} from '@/assets';
import CustomText from '@/components/custom_text';
import Spacer from '@/components/spacer';
import {SpaceHorizontal} from '@/shared/constants/Another';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {moderateVertical} from '@/utils/responsive';
import {Image, ImageBackground, StyleSheet, View} from 'react-native';
import {CustomTextInput} from './components/custom_txtInput';
import { CustomButton } from '@/components/custom_btn';
import { ChooseRole } from './components/choose_role';

export const LoginScreen = () => {
  
  return (
    <ImageBackground source={imgs.splash} style={styles.container}>
      <Image
        source={imgs.logoApp}
        style={styles.logoApp}
        resizeMode="center"
      />
      <Spacer h={30} />
      <CustomText
        text="Đăng nhập"
        color={COLORS.brown}
        fontFamily={FontFamily.bold}
        fontSize={FontSize.s24}
      />
      <Spacer h={30} />

      <View style={styles.viewWrapTxtInput}>
        <CustomTextInput
          placeholder="Tên đăng nhập"
          iconLeft={<TabAccountIcon />}
        />
        <Spacer h={16} />
        <CustomTextInput
          placeholder="Mật khẩu"
          iconLeft={<PasswordIcon />}
          isSecurityMode={true}
        />
         <Spacer h={16} />
         <CustomButton title='Đăng nhập'/>
      </View>

      <ChooseRole />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  viewWrapTxtInput: {paddingHorizontal: SpaceHorizontal, width: '100%',},
  logoApp: {height: moderateVertical(120), width: '100%'}
});
