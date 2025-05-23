import { COLORS } from '@/shared/constants/Colors';
import React from 'react';
import {View, ViewStyle} from 'react-native';

type DividerProps = {
  color?: string;
  length?: number;
  thickness?: number;
  vertical?: boolean;
  style?: ViewStyle;
};

function Divider({
  color = COLORS.yellowBorder,
  length,
  thickness = 1,
  vertical = false,
  style,
}: DividerProps) {
  const lineStyle: ViewStyle = {
    backgroundColor: color,
    width: vertical ? thickness : length,
    height: vertical ? length : thickness,
    borderRadius: 100,
  };

  return <View style={[lineStyle, style]} />;
}

export default Divider;
