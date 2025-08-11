import React from 'react';
import {View, Button, StyleSheet} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {CustomTextInput} from '@/screens/Authentication/components/custom_txtInput';
import {COLORS} from '@/shared/constants/Colors';
import {CustomButton} from '@/components/custom_btn';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({navigation}: Props) {
  return (
    <View style={styles.container}>
      <CustomTextInput
        placeholder="Tài khoản"
        moreStyles={{marginHorizontal: 20, marginBottom: 15}}
      />
      <CustomTextInput
        placeholder="Mật khẩu"
        moreStyles={{marginHorizontal: 20, marginBottom: 15}}
      />
      <CustomButton
        title="Đăng nhập"
        onPress={() => navigation.navigate('Store')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.bgr,
  },
});
