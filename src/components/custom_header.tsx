import React, {memo, ReactNode} from 'react';
import {ImageBackground, View, StyleSheet} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import CustomText from './custom_text';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {moderateHorizontal, scaleVertical} from '@/utils/responsive';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import ScaleButton from './scale_button';
import {Expand} from './expand';
import {BackIcon, imgs} from '@/assets';
import {SpaceHorizontal} from '@/shared/constants/Another';

interface HeaderProp {
  title?: string;
  isShowBtnBack?: boolean;
  iconRight?: ReactNode;
  children?: ReactNode;
}

export const CustomHeader = ({
  title = '',
  iconRight,
  isShowBtnBack = true,
  children,
}: HeaderProp) => {
  const navigation = useNavigation<NavigationProp<any>>();
  const insets = useSafeAreaInsets();

  return (
    <View>
      <ImageBackground resizeMode="cover" source={imgs.bgrHeader} >
        <View
          style={[
            styles.containerUsefull,
            {paddingTop: insets.top + scaleVertical(20)},
          ]}>
          <Expand>
            {isShowBtnBack && (
              <ScaleButton onPress={() => navigation.goBack()}>
                <BackIcon size={18} />
              </ScaleButton>
            )}
          </Expand>

          <View style={styles.viewTitle}>
            <CustomText
              text={title ?? ""}
              fontSize={FontSize.s16}
              fontFamily={FontFamily.bold}
              style={{textAlign: 'center'}}
              color="white"
            />
          </View>

          <Expand>{iconRight && iconRight}</Expand>
        </View>
        {children}
      </ImageBackground>
    </View>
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
