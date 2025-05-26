import {View, Text, StyleSheet, TextStyle} from 'react-native';
import React from 'react';
import {RowText} from './row_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';

interface Props {
  label?: string;
  text: string;
  textColor?: string;
  backgroundColor?: string;
  status?: 'success' | 'pending' | 'failed';
}

const RowTextStatus = ({
  label,
  text,
  textColor,
  backgroundColor,
  status,
}: Props) => {
  const getBackgroundColor = () => {
    if (status === 'success') return COLORS.green;
    if (status === 'pending') return COLORS.redPending;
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

  return <RowText value={text} label={label ?? ''} valueStyle={valueStyles} />;
};

export default RowTextStatus;
const styles = StyleSheet.create({
  status: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontFamily: FontFamily.bold,
    fontSize: FontSize.s12,
    textAlign: 'center',
    minWidth: 50,
  },
});
