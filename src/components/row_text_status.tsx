import {View, Text, StyleSheet, TextStyle, ViewStyle} from 'react-native';
import React from 'react';
import {RowText} from './row_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';
import {normalize} from '@/utils/responsive';

interface Props {
  label: string;
  value: string;
  containerStyle?: ViewStyle;
  textColor?: string;
  backgroundColor?: string;
  status?: 'success' | 'pending' | 'failed';
}

const RowTextStatus = ({
  label,
  value,
  containerStyle,
  textColor,
  backgroundColor,
  status,
}: Props) => {
  const getBackgroundColor = () => {
    if (status === 'success') return COLORS.green;
    if (status === 'pending') return COLORS.yellowBorder;
    return COLORS.red;
  };

  const getTextColor = () => {
    if (status === 'pending') return COLORS.brown;
    return COLORS.white;
  };

  const valueStyles = StyleSheet.flatten([
    styles.status,
    {
      color: getTextColor(),
      backgroundColor: getBackgroundColor(),
    },
    ...(textColor ? [{color: textColor}] : []),
    ...(backgroundColor ? [{backgroundColor: backgroundColor}] : []),
  ]);

  return (
    <RowText
      value={value}
      label={label ?? ''}
      valueStyle={valueStyles}
      containerStyle={containerStyle}
    />
  );
};

export default RowTextStatus;
const styles = StyleSheet.create({
  status: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontFamily: FontFamily.bold,
    fontSize: normalize(FontSize.s12),
    textAlign: 'center',
    minWidth: 50,
  },
});
