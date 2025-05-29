// utils/SvgWrapper.tsx
import { normalize } from '@/utils/responsive';
import React from 'react';
import {ViewStyle} from 'react-native';

interface SvgWrapperProps {
  component: React.ComponentType<any>;
  size?: number;
  color?: string;
  strokeColor?: string;
  style?: ViewStyle;
}

const SvgWrapper = ({
  component: SvgComponent,
  size = 20,
  color,
  strokeColor,
  style,
  ...props
}: SvgWrapperProps) => {
  const scaledSize = normalize(size);

  return (
    <SvgComponent
      size={scaledSize}
      fill={color}
      stroke={strokeColor}
      style={style}
      {...props}
    />
  );
};

export default SvgWrapper;
