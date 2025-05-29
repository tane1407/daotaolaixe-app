import React from 'react';
import {View, StyleSheet, StyleProp, ViewStyle} from 'react-native';
import CustomText from '@/components/custom_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';
import {scaleHorizontal} from '@/utils/responsive';
import UniImage from '@/components/uni_image';
import {DotAndTxt} from '@/components/dot_and_txt';

interface StudentInfoProps {
  avatar: React.ReactNode;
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
}) => {
  return (
    <View style={styles.container}>
      <UniImage uri={avatar} mode="cover" style={styles.avatar} />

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

      {state !== -1 && (
        <View style={{marginLeft: 8}}>
          <DotAndTxt
            label={
              state == 0
                ? 'Đăng kí báo vắng'
                : state == 1
                ? 'Báo vắng'
                : state == 2
                ? 'Đã đi học'
                : ''
            }
            status={state == 0 ? 'success' : state == 1 ? 'pending' : 'failed'}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    height: scaleHorizontal(45),
    aspectRatio: 1,
    borderRadius: 100,
    marginRight: 8,
  },
  infoSection: {
    flex: 1,
    justifyContent: 'center',
  },
});

export default StudentInfo;
