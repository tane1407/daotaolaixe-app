import { CustomHeader } from '@/components/custom_header';
import {View} from 'react-native';

export const TrainingProgressScreen = () => {
  return (
    <View style={{flex: 1}}>
      <CustomHeader title='Quá trình đào tạo' isShowBtnBack={false}/>
    </View>
  );
};
