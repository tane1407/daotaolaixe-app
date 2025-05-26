import {COLORS} from '@/shared/constants/Colors';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import CustomText from './custom_text';
import Spacer from './spacer';
import {FontFamily} from '@/shared/constants/FontStyles';
import {moderateHorizontal} from '@/utils/responsive';

interface CheckBoxProps {
  isSelected: boolean;
  text: string;
  onPress: () => void;
}

const sizeCheckBox = moderateHorizontal(18);
const sizeCircle = sizeCheckBox * 0.6;

export const CheckBox = ({
  isSelected,
  text,
  onPress,

}: CheckBoxProps) => {
  

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={styles.container}>
      <View
        style={[
          styles.borderCheckbox,
          {
            borderColor: isSelected ? COLORS.primary : COLORS.txtBlack,
          },
        ]}>
        {isSelected && <View style={styles.circle} />}
      </View>
      <Spacer w={8} />
      <CustomText
        text={text}
        fontFamily={FontFamily.medium}
      />
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 8,
    alignItems: 'center',
  },
  borderCheckbox: {
    borderWidth: 1,
    borderRadius: 100,
    height: sizeCheckBox,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    backgroundColor: COLORS.primary,
    width: sizeCircle,
    aspectRatio: 1,
    borderRadius: 100,
  },
  btnCheckSquare: {
    flexDirection: 'row',
    marginRight: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  haveCheckSquare: {
    flex: 1,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkSquare: {
    height: sizeCheckBox,
    aspectRatio: 1,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.yellowBorder,
    marginRight: 6,
  },
});
