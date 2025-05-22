import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import {
  normalize,
  moderateVertical,
  moderateHorizontal,
} from '@/utils/responsive';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import CustomText from '@/components/custom_text';
import ScaleButton from '@/components/scale_button';
interface AccountOptionItemProps {
  icon: React.ReactNode;
  text: string;
  onPress: () => void;
}

const AccountOptionItem: React.FC<AccountOptionItemProps> = ({
  icon,
  text,
  onPress,
}) => {
  return (
    <ScaleButton onPress={onPress}>
      <View style={styles.container}>
        <View style={styles.iconContainer}>{icon}</View>
        <CustomText
          text={text}
          fontFamily={FontFamily.medium}
          fontSize={FontSize.s14}
          color={COLORS.txtBlack}
        />
      </View>
    </ScaleButton>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: moderateVertical(12), 
    paddingHorizontal: moderateHorizontal(10), 
  },
  iconContainer: {
    width: normalize(24),
    height: normalize(24),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: moderateHorizontal(16), // Tăng khoảng cách một chút cho đẹp hơn
  },
});

export default AccountOptionItem;