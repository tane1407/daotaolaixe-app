import CustomText from '@/components/custom_text';
import {View} from 'react-native';

export const AccountScreen = () => {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <CustomText text="Tài khoản học viên" />
    </View>
  );
};
