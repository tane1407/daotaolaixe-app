import { SpaceHorizontal } from '@/shared/constants/Another';
import {COLORS} from '@/shared/constants/Colors';
import {ReactNode} from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';

interface ViewUsefullProps {
  children: ReactNode;
  moreStyles?: ViewStyle;
}

export const ViewUsefull = ({children, moreStyles}: ViewUsefullProps) => {
  return <View style={[styles.container, moreStyles]}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SpaceHorizontal
  },
});
