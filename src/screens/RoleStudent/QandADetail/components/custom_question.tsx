import {CalendarIcon} from '@/assets';
import CustomText from '@/components/custom_text';
import Spacer from '@/components/spacer';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface Question {
  question: string;
  date: string;
}

interface Props {
  item: Question;
}

export default function Question({item}: Props) {
  return (
    <View style={styles.container}>
      <CustomText fontFamily={FontFamily.bold}>
        {'Câu hỏi: '}
        <CustomText fontFamily={FontFamily.regular}>{item.question}</CustomText>
      </CustomText>

      <Spacer h={4} />

      <View style={styles.row}>
        <CalendarIcon size={20} />
        <Spacer w={4} />
        <CustomText
          fontSize={FontSize.s14}
          color={COLORS.txtGray}
          text={item.date}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderColor: '#F4E7DC',
    borderBottomWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
