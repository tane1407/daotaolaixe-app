import React from 'react';
import {View, StyleSheet, TextStyle, ViewStyle} from 'react-native';
import CustomText from '@/components/custom_text';
import {COLORS} from '@/shared/constants/Colors';

interface Props {
  label: string;
  value: string | number;
  valueStyle?: TextStyle;
  containerStyle?: ViewStyle;
}

export function RowText({label, value, valueStyle, containerStyle}: Props) {
  return (
    <View style={[styles.row, containerStyle]}>
      <CustomText color={COLORS.txtGray}>{label}</CustomText>
      <CustomText styles={StyleSheet.flatten([valueStyle, {flexShrink: 1}])}>
        {value}
      </CustomText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
});
