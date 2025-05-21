import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { normalize, moderateVertical, moderateHorizontal } from '@/utils/responsive';


import { COLORS } from '@/shared/constants/Colors';
import { FontFamily, FontSize } from '@/shared/constants/FontStyles'; 
import CustomText from '@/components/custom_text'; 

interface AccountOptionItemProps {
  icon: React.ReactNode;
  text: string;
  onPress: () => void;
  textColor?: string;
  textFontFamily?: string;
  textFontSize?: number;
}

const AccountOptionItem: React.FC<AccountOptionItemProps> = ({
  icon,
  text,
  onPress,
  textColor = COLORS.txtBlack, 
  textFontFamily = FontFamily.medium, 
  textFontSize = FontSize.s14, 
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconContainer}>{icon}</View>
      <CustomText
        text={text}
        fontFamily={FontFamily.medium} 
        fontSize={FontSize.s14}      
        color={COLORS.txtBlack}      
        
      />
    </TouchableOpacity>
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