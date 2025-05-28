import CustomText from '@/components/custom_text';
import {RowText} from '@/components/row_text';
import RowTextStatus from '@/components/row_text_status';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import React from 'react';
import {View, StyleSheet} from 'react-native';

interface Props {
  subject: string;
  teacher: string;
  date: string;
  score: number;
  status: 'success' | 'pending' | 'failed';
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
  const getStatusText = (
    statusType: 'success' | 'pending' | 'failed',
  ): string => {
    switch (statusType) {
      case 'success':
        return 'Đạt';
      case 'pending':
        return 'Chờ kiểm tra';
      case 'failed':
        return 'Chưa đạt';
    }
  };

  return (
    <View style={styles.container}>
      <CustomText styles={styles.subject}>{subject}</CustomText>

      <RowText label={'Giáo viên:'} value={teacher} valueStyle={styles.value} />
      <RowText
        label={'Ngày kiếm tra:'}
        value={date}
        valueStyle={{color: '#0089DC'}}
      />
      <RowText
        label={'Điểm:'}
        value={score}
        valueStyle={{fontFamily: FontFamily.bold}}
      />

      <RowTextStatus
        label="Trạng thái"
        text={getStatusText(status)}
        status={status}
      />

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

  label: {
    fontSize: FontSize.s16,
    color: '#858585',
  },
  value: {
    fontSize: FontSize.s16,
    fontFamily: FontFamily.regular,
    color: COLORS.txtBlack,
  },
  boldText: {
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
