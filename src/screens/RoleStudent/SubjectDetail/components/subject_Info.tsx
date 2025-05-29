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
  return (
    <View style={styles.container}>
      <CustomText styles={styles.subject}>{subject}</CustomText>

      <RowText label={'Giáo viên:'} value={teacher} />
      <RowText
        label={'Ngày kiếm tra:'}
        value={date}
        valueStyle={{color: COLORS.blue, fontFamily: FontFamily.bold}}
      />
      <RowText
        label={'Điểm:'}
        value={score}
        valueStyle={{fontFamily: FontFamily.bold}}
      />

      <RowTextStatus label="Trạng thái: " value={'Đợi'} status={'pending'} />

      {note && (
        <RowText
          label={'Ghi chú: '}
          value={note}
          containerStyle={{marginBottom: 0}}
        />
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
});
