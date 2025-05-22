import React, { useState} from 'react';
import {
  ActivityIndicator,
  ImageStyle,
  StyleProp,
  StyleSheet,
  View,
} from 'react-native';
import FastImage, {
  ResizeMode,
  ImageStyle as FastImageStyle,
} from 'react-native-fast-image';
import {scaleHorizontal} from '../utils/responsive';
import {NoImageIcon} from '@/assets';
import {COLORS} from '@/shared/constants/Colors';

interface UniImgProp {
  uri?: any;
  style?: ImageStyle;
  mode?: ResizeMode;
  onload?: Function;
}

const isRemote = (uri: any) => {
  return (
    typeof uri == 'string' &&
    (uri?.startsWith('http') ||
      uri?.startsWith('https') ||
      uri?.includes('data:image/png;base64'))
  );
};

const UniImage = ({
  uri = '',
  style,
  mode = 'contain',
}: UniImgProp) => {
  const remote = isRemote(uri);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  if (isError) {
    return (
      <View style={[style, styles.bgrImgError]}>
        <NoImageIcon size={30} />
      </View>
    );
  } else if (remote) {
    return (
      <View>
        {isLoading && (
          <ActivityIndicator
            size={scaleHorizontal(26)}
            color={COLORS.primary}
            style={styles.loading}
          />
        )}
        <FastImage
          source={{uri: uri}}
          style={style as StyleProp<FastImageStyle>}
          resizeMode={mode}
          onLoadStart={() => setIsLoading(true)}
          onLoadEnd={() => setIsLoading(false)}
          onError={() => {
            setIsError(true);
          }}
        />
      </View>
    );
  } else {
    return (
      <FastImage
        source={uri}
        style={style as StyleProp<FastImageStyle>}
        resizeMode={mode}
        onError={() => {
          setIsError(true);
        }}
      />
    );
  }
};

const styles = StyleSheet.create({
  loading: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 99,
  },
  bgrImgError: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default UniImage;
