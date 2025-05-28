import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import CustomText from '@/components/custom_text';
import { FontFamily, FontSize } from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import {normalize, scaleVertical, moderateVertical} from '@/utils/responsive';

interface InfoRowProps {
  label: string;
  value: string;
  containerStyle?: StyleProp<ViewStyle>;
}

const BLUE_VALUE_LABELS: string[] = ["Ngày dạy:", "Ngày học:", "Thời gian đăng ký:"];

const BOLD_VALUE_LABELS: string[] = ["Thời gian:", "Điểm:", "Hạng xe:"];

const InfoRow: React.FC<InfoRowProps> = ({
  label,
  value,
  containerStyle,
}) => {

  const valueColor = BLUE_VALUE_LABELS.includes(label) ? COLORS.blue : COLORS.txtBlack;

  const valueFontFamily = BOLD_VALUE_LABELS.includes(label) ? FontFamily.bold : FontFamily.regular;


  return (
    <View style={[styles.container, containerStyle]}>

      <CustomText
        text={label}
        fontFamily={FontFamily.light} 
        fontSize={FontSize.s13}       
        color={COLORS.txtGray}        

      />

      <CustomText
        text={value}
        fontFamily={valueFontFamily}
        fontSize={FontSize.s13}
        color={valueColor}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', 
    width: '100%',
    paddingVertical: moderateVertical(6),   
  },
});

export default InfoRow;