import CustomText from '@/components/custom_text';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import React from 'react';
import {View, StyleSheet} from 'react-native';

interface Props {
  subject: string;
  teacher: string;
  date: string;
  score: number;
  status: string;
  note: string;
}

export default function SubjectInfo({
  subject,
  teacher,
  date,
  score,
  status,
  note,
}: Props) {
  const isPassed = status === 'Đạt';

  return (
    <View style={styles.container}>
      <CustomText styles={styles.subject}>{subject}</CustomText>

      <View style={styles.row}>
        <CustomText styles={styles.label}>Giáo viên:</CustomText>
        <CustomText styles={styles.value}>{teacher}</CustomText>
      </View>

      <View style={styles.row}>
        <CustomText styles={styles.label}>Ngày kiểm tra:</CustomText>
        <CustomText styles={{...styles.value, ...styles.date}}>
          {date}
        </CustomText>
      </View>

      <View style={styles.row}>
        <CustomText styles={styles.label}>Điểm:</CustomText>
        <CustomText styles={{...styles.value, ...styles.score}}>
          {score}
        </CustomText>
      </View>

      <View style={styles.row}>
        <CustomText styles={styles.label}>Trạng thái:</CustomText>
        <CustomText
          styles={{
            ...styles.status,
            ...(isPassed ? styles.passed : styles.failed),
          }}>
          {status}
        </CustomText>
      </View>

      {note && (
        <>
          <CustomText styles={styles.label}>Ghi chú:</CustomText>
          <CustomText styles={styles.note}>{note}</CustomText>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  subject: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.s18,
    color: COLORS.txtBlack,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: FontSize.s16,
    color: '#858585',
  },
  value: {
    fontSize: FontSize.s16,
    fontFamily: FontFamily.regular,
    color: COLORS.txtBlack,
  },
  date: {
    fontFamily: FontFamily.bold,
    color: '#0089DC',
    fontWeight: '600',
  },
  score: {
    fontFamily: FontFamily.bold,
  },
  status: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontFamily: FontFamily.bold,
    fontSize: FontSize.s12,
    textAlign: 'center',
    minWidth: 50,
  },
  passed: {
    backgroundColor: '#28a745',
    color: '#fff',
  },
  failed: {
    backgroundColor: '#dc3545',
    color: '#fff',
  },
  note: {
    marginTop: 4,
    fontSize: FontSize.s16,
  },
});
