import { ReactNode} from 'react';
import {View} from 'react-native';

interface ExpandType {
  children?: ReactNode;
}

export const Expand = ({children}: ExpandType) => {
  return <View style={{flex: 1}}>{children}</View>;
};
