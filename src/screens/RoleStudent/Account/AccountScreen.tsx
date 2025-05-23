import React from 'react';
import {StyleSheet, View, FlatList} from 'react-native';
import ProfileIcon from '@/assets/svg/Person.svg';
import LicenseIcon from '@/assets/svg/License.svg';
import TagIcon from '@/assets/svg/InvitionCode.svg';
import InfoIcon from '@/assets/svg/Info.svg';
import LogoutIcon from '@/assets/svg/Exit.svg';
import AccountOptionItem from './components/account_option_item';
import {moderateVertical} from '@/utils/responsive';
import {COLORS} from '@/shared/constants/Colors';
import {CustomHeader} from '@/components/custom_header';
import {SpaceHorizontal} from '@/shared/constants/Another';
import CustomText from '@/components/custom_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import Spacer from '@/components/spacer';
import UniImage from '@/components/uni_image';

const userData = {
  name: 'Trần Văn Thành',
  id: '46001K112B1001 - 046203006149',
};

const menuItemsData = [
  {key: 'profile', text: 'Hồ sơ cá nhân', icon: <ProfileIcon />},
  {key: 'license', text: 'Thông tin giấy phép lái xe', icon: <LicenseIcon />},
  {key: 'referral', text: 'Mã giới thiệu', icon: <TagIcon />},
  {
    key: 'app_info',
    text: 'Thông tin ứng dụng',
    icon: <InfoIcon />,
  },
  {
    key: 'logout',
    text: 'Đăng xuất',
    icon: <LogoutIcon />,
  },
];

const AVATAR_DISPLAY_SIZE = moderateVertical(90);

export const AccountScreen = () => {
  return (
    <View style={styles.container}>
      <CustomHeader
        isShowBtnBack={false}
        stylesHeader={{height: moderateVertical(150)}}
      />

      <View style={styles.whiteSheet}>
        <UniImage
          uri={
            'https://img.tripi.vn/cdn-cgi/image/width=700,height=700/https://gcs.tripi.vn/public-tripi/tripi-feed/img/482763KuS/anh-mo-ta.png'
          }
          mode="cover"
          style={styles.avatar}
        />

        <CustomText
          styles={{textAlign: 'center', marginVertical: 8}}
          fontSize={FontSize.s18}
          color={COLORS.brown}
          text={userData.name}
          fontFamily={FontFamily.bold}
        />

        <CustomText
          styles={{textAlign: 'center'}}
          fontSize={FontSize.s12}
          text={userData.id}
        />

        <Spacer h={moderateVertical(25)} />

        <FlatList
          data={menuItemsData}
          renderItem={({item}) => (
            <AccountOptionItem
              key={item.key}
              icon={item.icon}
              text={item.text}
              onPress={() => {}}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    paddingHorizontal: SpaceHorizontal,
    marginTop: -20,
  },
  avatar: {
    height: AVATAR_DISPLAY_SIZE,
    aspectRatio: 1,
    borderRadius: 100,
    marginTop: -AVATAR_DISPLAY_SIZE / 2,
    borderWidth: 1,
    borderColor: COLORS.white,
    alignSelf: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.yellowBorder,
  },
});
