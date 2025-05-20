import {View, ViewStyle} from 'react-native';

interface SpacerProps {
  w?: number;
  h?: number;
  style?: ViewStyle;
  prop?: View;
}

const Spacer = ({w, h, style, prop}: SpacerProps) => {
  return <View style={[{width: w, height: h}, {...style}]} {...prop} />;
};

export default Spacer;
