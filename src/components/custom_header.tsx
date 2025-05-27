import React, {memo, ReactNode} from 'react';
import {ImageBackground, View, StyleSheet, ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import CustomText from './custom_text';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { moderateHorizontal, scaleVertical } from '@/utils/responsive';
import { FontFamily, FontSize } from '@/shared/constants/FontStyles';
import ScaleButton from './scale_button';
import { Expand } from './expand';
import { BackIcon, imgs } from '@/assets';
import { SpaceHorizontal } from '@/shared/constants/Another';

interface HeaderProp {
  title?: string;
  isShowBtnBack?: boolean;
  iconRight?: ReactNode;
  stylesHeader?: ViewStyle;
}

export const CustomHeader = ({
  title = '',
  iconRight,
  isShowBtnBack = true,
  stylesHeader,
}: HeaderProp) => {
  const navigation = useNavigation<NavigationProp<any>>();
  const insets = useSafeAreaInsets();

  return (
    <ImageBackground
      style={stylesHeader}
      resizeMode="cover"
      source={imgs.bgrHeader}>
      <View
        style={[
          styles.containerUsefull,
          {paddingTop: insets.top + scaleVertical(20)},
        ]}>
        <Expand>
          {isShowBtnBack && (
            <ScaleButton onPress={() => navigation.goBack()}>
              <BackIcon size={16} />
            </ScaleButton>
          )}
        </Expand>

        <View style={styles.viewTitle}>
          <CustomText
            text={title ?? ''}
            fontSize={FontSize.s20}
            fontFamily={FontFamily.bold}
            styles={{textAlign: 'center'}}
            color="white"
          />
        </View>

        <Expand>{iconRight && iconRight}</Expand>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  containerUsefull: {
    flexDirection: 'row',
    paddingBottom: scaleVertical(16),
    paddingHorizontal: SpaceHorizontal,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imgLogoApp: {
    height: moderateHorizontal(34),
    width: moderateHorizontal(130),
  },
  viewTitle: {
    flex: 5,
  },
  centeredView: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
});

export default memo(CustomHeader);
