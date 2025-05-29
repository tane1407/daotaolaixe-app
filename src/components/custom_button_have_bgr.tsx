import {SpaceHorizontal} from '@/shared/constants/Another';
import {COLORS} from '@/shared/constants/Colors';
import {StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {CustomButton} from './custom_btn';

interface CustomButtonHaveBgrProps {
  onPress?: () => void;
  text: string;
}

export const CustomButtonHaveBgr = ({
  onPress = () => {},
  text = '',
}: CustomButtonHaveBgrProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.viewWrapBtn,
        {
          paddingBottom: insets.bottom ?? 15,
        },
      ]}>
      <CustomButton title={text} onPress={onPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  viewWrapBtn: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.yellowBorder,
    paddingHorizontal: SpaceHorizontal,
    paddingTop: 15,
  },
});
