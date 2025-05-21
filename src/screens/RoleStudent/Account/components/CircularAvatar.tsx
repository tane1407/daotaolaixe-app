import React from 'react';
import { View, Image, StyleSheet, ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';
import { normalize } from '@/utils/responsive';
import { COLORS } from '@/shared/constants/Colors'; // Import COLORS

interface CircularAvatarProps {
  source: ImageSourcePropType;
  size: number; 
  containerStyle?: StyleProp<ViewStyle>; 
}

const CircularAvatar: React.FC<CircularAvatarProps> = ({
  source,
  size,
  containerStyle,
}) => {
  const scaledSize = normalize(size);

  return (
    <View
      style={[
        styles.baseContainer, 
        {
          width: scaledSize,
          height: scaledSize,
          borderRadius: scaledSize / 2,
          
        },
        containerStyle, 
      ]}
    >
      <Image
        source={source}
        style={{
          width: scaledSize,
          height: scaledSize,
          borderRadius: scaledSize / 2, 
        }}
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  baseContainer: {
    overflow: 'hidden', 
  },
});

export default CircularAvatar;