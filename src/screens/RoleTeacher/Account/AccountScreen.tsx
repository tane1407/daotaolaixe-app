import { CustomHeader } from '@/components/custom_header';
import {View} from 'react-native';

export const AccountScreen = () => {
  return (
    <View style={{flex: 1}}>
      <CustomHeader isShowBtnBack={false}/>
    </View>
  );
};
