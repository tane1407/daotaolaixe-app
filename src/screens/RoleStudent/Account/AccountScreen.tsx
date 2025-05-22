import React from 'react';
import {StyleSheet, View, Text, FlatList} from 'react-native';
import ProfileIcon from '@/assets/svg/Person.svg';
import LicenseIcon from '@/assets/svg/License.svg';
import TagIcon from '@/assets/svg/InvitionCode.svg';
import InfoIcon from '@/assets/svg/Info.svg';
import LogoutIcon from '@/assets/svg/Exit.svg';
import CircularAvatar from './components/CircularAvatar';
import AccountOptionItem from './components/AccountOptionItem';
import {
  normalize,
  moderateVertical,
  moderateHorizontal,
} from '@/utils/responsive';
import {COLORS} from '@/shared/constants/Colors';
import {CustomHeader} from '@/components/custom_header';
import {SpaceHorizontal} from '@/shared/constants/Another';
import CustomText from '@/components/custom_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import Spacer from '@/components/spacer';

const userAvatar = require('./assets/avatar_example.png');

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
        <View
          style={{marginTop: -AVATAR_DISPLAY_SIZE / 2, alignSelf: 'center'}}>
          <CircularAvatar source={userAvatar} size={AVATAR_DISPLAY_SIZE} />
        </View>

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
  avatarOuterContainer: {
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 1,
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    paddingHorizontal: SpaceHorizontal,
    marginTop: -20,
  },
  whiteSheetContent: {
    alignItems: 'center',
    paddingHorizontal: moderateHorizontal(20),
  },
  userName: {
    fontSize: normalize(18),
    fontWeight: 'bold',
    textAlign: 'center',
    color: COLORS.brown,
  },
  userId: {
    fontSize: normalize(12),
    textAlign: 'center',
    color: COLORS.txtBlack,
  },
  menuList: {
    width: '100%',
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.bgrPrimary,
  },
});
