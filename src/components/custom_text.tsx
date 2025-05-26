import React, {ReactNode} from 'react';
import {Platform, Text, TextProps, TextStyle} from 'react-native';
import {normalize} from '@/utils/responsive';
import {FontFamily} from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import Animated from 'react-native-reanimated';


interface CustomText extends TextProps{
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  styles?: TextStyle;
  moreProp?: TextProps;
  children?: ReactNode;
  canScale?: boolean;
  onLayout?: (event: any) => void;
}

const generateFontWeightInIos = (fontFamily: string) => {
  if (Platform.OS === 'ios') {
    switch (fontFamily) {
      case FontFamily.bold:
        return '700';
      case FontFamily.medium:
        return '600';
      case FontFamily.regular:
        return '400';
      case FontFamily.regular:
        return '400';
      case FontFamily.italic:
        return '400';
      case FontFamily.italicMedium:
        return '600';
      default:
        return 'normal';
    }
  }

  return undefined;
};

const CustomText = ({
  text = '',
  fontSize = 16,
  fontFamily = FontFamily.regular,
  color = COLORS.txtBlack,
  styles,
  moreProp,
  children,
  onLayout,
}: CustomText) => {
  return (
    <Animated.Text
      allowFontScaling={false}
      onLayout={onLayout}
      style={[
        {
          fontSize: normalize(fontSize),
          fontFamily: fontFamily,
          color: color,
          fontWeight: generateFontWeightInIos(fontFamily),
          fontStyle:
            Platform.OS == 'ios' &&
            (fontFamily === FontFamily.italic ||
              fontFamily === FontFamily.italicMedium)
              ? 'italic'
              : undefined,
        },
        styles,
      ]}
      {...moreProp}>
      {text ?? ''}
      {children}
    </Animated.Text>
  );
};

export default CustomText;
