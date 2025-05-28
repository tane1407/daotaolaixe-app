import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import CustomText from '@/components/custom_text';
import { FontFamily, FontSize } from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import {normalize, scaleVertical, moderateVertical} from '@/utils/responsive';
import UniImage from '@/components/uni_image';

interface StudentInfoProps {
    avatar:React.ReactNode;
    name: string;
    phone: string;
    state: number;
    containerStyle?: StyleProp<ViewStyle>;
}
  
const StudentInfo: React.FC<StudentInfoProps> = ({
    avatar,
    name,
    phone,
    state,
    containerStyle,
  }) => {

    const getStateDisplay = (state: number): { label: string, color: string } => {
        switch (state) {
          case 1:
            return { label: 'Đăng ký bổ sung', color: COLORS.yellowOrange };
          case 2:
            return { label: 'Báo vắng', color: COLORS.red };
          default:
            return { label: '', color: COLORS.transparent };
        }
      };
    
    const { label: stateLabel, color: stateColor } = getStateDisplay(state);

    return (
      <View style={[styles.container, containerStyle]}>
        <View style={styles.avatarWrapper}>
            <UniImage
            uri={
                'https://img.tripi.vn/cdn-cgi/image/width=700,height=700/https://gcs.tripi.vn/public-tripi/tripi-feed/img/482763KuS/anh-mo-ta.png'
            }
            mode="cover"
            style={styles.avatar}
            />
        </View>
        
        <View style={styles.infoSection}>
            <CustomText
            text={name}
            fontFamily={FontFamily.medium}
            fontSize={FontSize.s14}
            color={COLORS.txtBlack}
            />
            <CustomText
            text={phone}
            fontFamily={FontFamily.regular}
            fontSize={FontSize.s13}
            color={COLORS.txtGray}
            />
        </View>
            
        
        
        <View style={styles.statusWrapper}>
            {stateLabel !== '' && (
                <CustomText
                text={stateLabel}
                fontFamily={FontFamily.medium}
                fontSize={FontSize.s13}
                color={stateColor}
                />
            )}
        </View>
      </View>
    );
  };

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      paddingVertical: moderateVertical(6),
    },
    avatarWrapper: {
      height: moderateVertical(50),
      width: moderateVertical(50),
      borderRadius: moderateVertical(25),
      overflow: 'hidden',
      marginRight: 12,
    },
    avatar: {
      height: '100%',
      width: '100%',
      borderRadius: 100,
      borderWidth: 1,
      borderColor: COLORS.white,
    },
    infoSection: {
      flex: 1,
      justifyContent: 'center',
    },
    statusWrapper: {
      marginLeft: 8,
    },
  });

export default StudentInfo;