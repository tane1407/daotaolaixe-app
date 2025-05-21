import React from 'react';
import { StyleSheet,View,ScrollView,StatusBar,Text,} from 'react-native';
import ProfileIcon from '@/assets/svg/Person.svg';     
import LicenseIcon from '@/assets/svg/License.svg';  
import TagIcon from '@/assets/svg/InvitionCode.svg';           
import InfoIcon from '@/assets/svg/Info.svg';         
import LogoutIcon from '@/assets/svg/Exit.svg';      
import CircularAvatar from './components/CircularAvatar';
import AccountOptionItem from './components/AccountOptionItem';
import { normalize, moderateVertical, moderateHorizontal } from '@/utils/responsive';
import { COLORS } from '@/shared/constants/Colors';

const userAvatar = require('./assets/avatar_example.png'); 

const userData = {
  name: 'Trần Văn Thành',
  id: '46001K112B1001 - 046203006149',
};


const menuItemsData = [
  { key: 'profile', text: 'Hồ sơ cá nhân', icon: <ProfileIcon />, onPress: () => console.log('Profile') },
  { key: 'license', text: 'Thông tin giấy phép lái xe', icon: <LicenseIcon />, onPress: () => console.log('License') },
  { key: 'referral', text: 'Mã giới thiệu', icon: <TagIcon />, onPress: () => console.log('Referral') },
  { key: 'app_info', text: 'Thông tin ứng dụng', icon: <InfoIcon />, onPress: () => console.log('App Info') },
  { key: 'logout', text: 'Đăng xuất', icon: <LogoutIcon />, onPress: () => console.log('Logout') },
];


const AVATAR_DISPLAY_SIZE = 90;
const WHITE_SHEET_TOP_MARGIN_RAW = 100;
const WHITE_SHEET_BORDER_RADIUS_RAW = 25;

export const AccountScreen = () => {
  const whiteSheetMarginTop = moderateVertical(WHITE_SHEET_TOP_MARGIN_RAW);
  const whiteSheetBorderRadius = normalize(WHITE_SHEET_BORDER_RADIUS_RAW);
  const avatarTopPosition = whiteSheetMarginTop - (normalize(AVATAR_DISPLAY_SIZE) / 2);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={[styles.avatarOuterContainer, { top: avatarTopPosition }]}>
        <CircularAvatar source={userAvatar} size={AVATAR_DISPLAY_SIZE} />
      </View>

      <ScrollView
        style={[
                  styles.whiteSheet,
                  {
                    marginTop: whiteSheetMarginTop,
                    borderTopLeftRadius: whiteSheetBorderRadius,
                    borderTopRightRadius: whiteSheetBorderRadius,
                  },
              ]}
        contentContainerStyle={styles.whiteSheetContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ height: normalize(AVATAR_DISPLAY_SIZE) / 2 + moderateVertical(15) }} />

        <Text style={styles.userName}>{userData.name}</Text>
        <View style={{height: moderateVertical(4)}} />
        <Text style={styles.userId}>{userData.id}</Text>
        <View style={{height: moderateVertical(25)}} />

        <View style={styles.menuList}>
          {menuItemsData.map((item, index) => (
            <React.Fragment key={item.key}>
              <AccountOptionItem
                icon={item.icon}
                text={item.text}
                onPress={item.onPress}
              />
              {index < menuItemsData.length - 1 && <View style={styles.separator} />}
            </React.Fragment>
          ))}
        </View>

        <View style={{height: moderateVertical(20)}} />
        
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  avatarOuterContainer: {
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 1,
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  whiteSheetContent: {
    alignItems: 'center',
    paddingHorizontal: moderateHorizontal(20),
  },
  userName: {
    fontSize: normalize(18),
    fontWeight: 'bold',
    textAlign: 'center',
    color: COLORS.brown 
  },
  userId: {
    fontSize: normalize(12),
    textAlign: 'center',
    color: COLORS.txtBlack 
  },
  menuList: {
    width: '100%',
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.bgrPrimary, 
  },
});
