import React, {ReactNode, useRef} from 'react';
import {Animated, Pressable, ViewStyle} from 'react-native';

interface ScaleButtonProps {
  onPress?: Function;
  style?: ViewStyle;
  children?: ReactNode;
  disabled?: boolean;
  hitSlop?: number;
}

const debounceTime = 600;

const ScaleButton = ({
  onPress = () => {},
  style = {},
  children,
  disabled,
  hitSlop = 8,
}: ScaleButtonProps) => {
  const animation = useRef(new Animated.Value(0)).current;
  const inputRange = [0, 1];
  const outputRange = [1, 0.95];
  const scale = animation.interpolate({inputRange, outputRange});
  const lastPressTime = useRef<number>(0);
  const isAnimating = useRef<boolean>(false);

  const handlePress = () => {
    const currentTime = new Date().getTime();

    if (currentTime - lastPressTime.current < debounceTime) {
      return;
    }

    if (isAnimating.current) {
      return;
    }

    lastPressTime.current = currentTime;
    isAnimating.current = true;

    Animated.sequence([
      Animated.timing(animation, {
        toValue: 1,
        useNativeDriver: true,
        duration: 150,
      }),
      Animated.timing(animation, {
        toValue: 0,
        useNativeDriver: true,
        duration: 150,
      }),
    ]).start(() => {
      isAnimating.current = false;
      onPress && onPress();
    });
  };

  return (
    <Pressable
      disabled={disabled}
      style={style}
      hitSlop={hitSlop}
      onPress={handlePress}>
      <Animated.View
        style={[
          {
            backgroundColor: 'transparent',
            transform: [{scale}],
          },
        ]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

export default ScaleButton;
