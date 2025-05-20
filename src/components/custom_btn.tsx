import {StyleSheet, View} from 'react-native';
import ScaleButton from './scale_button';
import CustomText from './custom_text';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';

interface CustomButtonProps {
  onPress?: () => void;
  title?: string;
}

export const CustomButton = ({
  onPress = () => {},
  title = 'Đăng nhập',
}: CustomButtonProps) => {
  return (
    <ScaleButton onPress={onPress}>
      <View style={styles.button}>
        <CustomText
          text={title}
          color={COLORS.white}
          fontFamily={FontFamily.bold}
          fontSize={FontSize.s16}
        />
      </View>
    </ScaleButton>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.brown,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
});
