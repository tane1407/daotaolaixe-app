import React, {memo, ReactNode} from 'react';
import {
  ImageBackground,
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {NavigationProp, useNavigation} from '@react-navigation/native';


interface FabProp {
  left?: number;
  right?: number;
  top?: number;
  bottom?: number;
  icon?: ReactNode;
}

export const FloatingActionButton = ({
  left,
  right,
  top,
  bottom,
  icon,
}: FabProp) => {
  const navigation = useNavigation<NavigationProp<any>>();
  const insets = useSafeAreaInsets();

  return (
    <View>
      <TouchableOpacity style={[styles.fab, {left, right, top, bottom}]}>
        {icon && icon}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#73190F',
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});

export default memo(FloatingActionButton);
