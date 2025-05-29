import {StyleSheet, View} from 'react-native';
import ScaleButton from './scale_button';
import {SpaceHorizontal} from '@/shared/constants/Another';
import {ReactNode} from 'react';
import {AddQuestionIcon} from '@/assets';
import {COLORS} from '@/shared/constants/Colors';

interface FloatingButtonProps {
  right?: number;
  bottom?: number;
  left?: number;
  top?: number;
  icon?: ReactNode;
  onPress?: () => void;
}

export const FloatingButton = ({
  right = SpaceHorizontal,
  bottom = 32,
  left,
  top,
  icon,
  onPress,
}: FloatingButtonProps) => {
  return (
    <ScaleButton
      style={StyleSheet.flatten([
        {
          bottom,
          right,
          left,
          top,
          position: 'absolute',
        },
      ])}
      onPress={onPress}>
      <View style={[styles.btn]}>
        {icon ? icon : <AddQuestionIcon size={22} />}
      </View>
    </ScaleButton>
  );
};

const styles = StyleSheet.create({
  btn: {
    borderRadius: 16,
    padding: 15,
    backgroundColor: COLORS.brown,
  },
});
