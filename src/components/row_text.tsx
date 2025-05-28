import React from 'react';
import {View, StyleSheet, ViewStyle, TextStyle} from 'react-native';
import CustomText from '@/components/custom_text';

interface Props {
  label: string;
  value: string | number;
  valueStyle?: TextStyle;
}

export function RowText({label, value, valueStyle}: Props) {
  return (
    <View style={styles.row}>
      <CustomText styles={styles.label}>{label}</CustomText>
      <CustomText styles={StyleSheet.flatten([styles.value, valueStyle])}>
        {value}
      </CustomText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: 16,
    color: '#858585',
  },
  value: {
    fontSize: 16,
    color: '#000',
  },
});
