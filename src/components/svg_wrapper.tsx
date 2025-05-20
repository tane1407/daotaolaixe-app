// utils/SvgWrapper.tsx
import { normalize } from '@/utils/responsive';
import React from 'react';
import {ViewStyle} from 'react-native';

interface SvgWrapperProps {
  component: React.ComponentType<any>;
  size?: number;
  w?: number;
  h?: number;
  color?: string;
  strokeColor?: string;
  style?: ViewStyle;
}

const SvgWrapper = ({
  component: SvgComponent,
  size = 20,
  w,
  h,
  color,
  strokeColor,
  style,
  ...props
}: SvgWrapperProps) => {
  const scaledSize = normalize(size);

  return (
    <SvgComponent
      width={w ?? scaledSize}
      height={h ?? scaledSize}
      fill={color}
      stroke={strokeColor}
      style={style}
      {...props}
    />
  );
};

export default SvgWrapper;
