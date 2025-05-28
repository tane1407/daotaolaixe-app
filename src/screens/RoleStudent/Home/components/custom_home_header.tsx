import React from 'react';
import {View, StyleSheet, ImageBackground} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import CustomText from '@/components/custom_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {SpaceHorizontal} from '@/shared/constants/Another';
import {TabnotificationIcon} from '@/assets';
import {moderateHorizontal, normalize} from '@/utils/responsive';
import ScaleButton from '@/components/scale_button';
import {imgs} from '@/assets';
import UniImage from '@/components/uni_image';
import {COLORS} from '@/shared/constants/Colors';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {SCREEN_NAMES_STACK_STUDENT} from '@/shared/constants/ScreenNames';

interface HeaderProp {
  date: string;
  isShowNotification?: boolean;
}

export const CustomHomeHeader = ({
  date,
  isShowNotification = true,
}: HeaderProp) => {
  const navigation = useNavigation<NavigationProp<any>>();
  const insets = useSafeAreaInsets();

  return (
    <ImageBackground resizeMode="cover" source={imgs.bgrHeader}>
      <View style={[styles.container, {paddingTop: insets.top + 20}]}>
        <View style={styles.viewUsefull}>
          {/* Avatar */}
          <View style={styles.viewAvatarAndUserInfo}>
            <UniImage
              uri={
                'https://img.tripi.vn/cdn-cgi/image/width=700,height=700/https://gcs.tripi.vn/public-tripi/tripi-feed/img/482763KuS/anh-mo-ta.png'
              }
              mode="cover"
              style={styles.avatar}
            />
            <View>
              <CustomText
                text={`Chào Harry Potter`}
                fontSize={18}
                fontFamily={FontFamily.bold}
                color="white"
              />
              <CustomText text={date} fontSize={12} color="white" />
            </View>
          </View>

          {/* Notification Icon */}
          <ScaleButton
            onPress={() =>
              navigation.navigate(SCREEN_NAMES_STACK_STUDENT.Notification)
            }>
            <TabnotificationIcon size={24} />
            {isShowNotification && (
              <View style={styles.notificationBadge}>
                <CustomText
                  color={COLORS.white}
                  fontSize={FontSize.s11}
                  text={'4'}
                />
              </View>
            )}
          </ScaleButton>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 30,
    paddingHorizontal: SpaceHorizontal,
  },
  viewUsefull: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  viewAvatarAndUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    marginRight: 10,
    height: normalize(50),
    aspectRatio: 1,
    borderRadius: 100,
  },

  notificationBadge: {
    position: 'absolute',
    top: -8,
    right: -5,
    backgroundColor: COLORS.red,
    width: moderateHorizontal(18),
    aspectRatio: 1,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
});


