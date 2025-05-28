import React from 'react';
import {View, StyleSheet} from 'react-native';
import CustomText from '@/components/custom_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';
// import
interface ItemPracticesProps {
  name: string;
  time: string;
  course: string;
  license: string;
  plate: string;
}
export const ItemPractice = ({
  name,
  time,
  course,
  license,
  plate,
}: ItemPracticesProps): React.JSX.Element => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <CustomText fontSize={FontSize.s16} fontFamily={FontFamily.bold}>
          {name}
        </CustomText>
      </View>

      <View style={styles.row}>
        <CustomText styles={styles.label}>Thời gian đăng ký: </CustomText>
        <CustomText fontFamily={FontFamily.bold} color={COLORS.blue1}>
          {time}
        </CustomText>
      </View>

      <View style={styles.row}>
        <CustomText styles={styles.label}>Khóa học: </CustomText>
        <CustomText>{course}</CustomText>
      </View>

      <View style={styles.row}>
        <CustomText styles={styles.label}>Hạng xe: </CustomText>
        <CustomText fontFamily={FontFamily.bold}>{license}</CustomText>
      </View>

      <View style={styles.row}>
        <CustomText styles={styles.label}>Biển số: </CustomText>
        <CustomText>{plate}</CustomText>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.bgrPrimary,
    padding: 16,
  },
  label: {
    fontSize: FontSize.s16,
    color: COLORS.gray,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
});
