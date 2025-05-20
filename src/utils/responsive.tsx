import {Dimensions} from 'react-native';

const h = Dimensions.get('screen').height;
const w = Dimensions.get('screen').width;
export const deviceHeight = h > w ? h : w;
export const deviceWidth = h > w ? w : h;
export const isLargeDevice = deviceWidth > 600;

const standardHeight = 845.7142857142857; // height of pixel 3 XL device
const standardWidth = 411.42857142857144; // width of pixel 3 XL device

export var scaleVertical = (value: number, maxValue?: number) => {
  const scale = Math.round(value * (deviceHeight / standardHeight));
  if (maxValue !== undefined && scale > maxValue) {
    return maxValue;
  }
  return scale;
};

export var scaleHorizontal = (value: number, maxValue?: number) => {
  const scale = Math.round(value * (deviceWidth / standardWidth));
  if (maxValue !== undefined && scale > maxValue) {
    return maxValue;
  }

  return scale;
};

export const normalize = (size: number) => {
  const factor = 0.6;
  const scale = Math.sqrt(
    (deviceWidth / standardWidth) * (deviceHeight / standardHeight),
  );
  const newSize = size + (size * scale - size) * factor;

  return Math.round(newSize);
};

export const moderateHorizontal = (size: number, factor = 0.4) => {
  return size + (scaleHorizontal(size) - size) * factor;
};

export const moderateVertical = (size: number, factor = 0.4) => {
  return size + (scaleVertical(size) - size) * factor;
};

