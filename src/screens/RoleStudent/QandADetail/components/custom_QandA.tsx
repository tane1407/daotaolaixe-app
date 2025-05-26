import {ArrowRightIcon, CalendarIcon, DotIcon, PersonChatIcon} from '@/assets';
import CustomText from '@/components/custom_text';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface QandA {
  id: string;
  question: string;
  author: string;
  date: string;
}

interface Props {
  item: QandA;
}

export default function QandAItem({item}: Props) {
  return (
    <View style={styles.container}>
      <CustomText text={item.question} />

      <View style={styles.metaRow}>
        <PersonChatIcon marginRight={5} />
        <CustomText
          fontSize={FontSize.s14}
          color={COLORS.txtGray}
          text={item.author}
        />
        <DotIcon size={5} marginHorizontal={10} />
        <CalendarIcon marginRight={5} />
        <CustomText
          fontSize={FontSize.s14}
          color={COLORS.txtGray}
          text={item.date}
        />
      </View>

      <View style={styles.footer}>
        <CustomText
          text="Xem trả lời"
          fontSize={FontSize.s14}
          color={COLORS.blue}
          fontFamily={FontFamily.bold}
        />
        <ArrowRightIcon size={12} marginHorizontal={5} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderColor: '#f0e9d9',
    borderBottomWidth: 1,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-start', // căn trái
    alignItems: 'center',
  },
  author: {
    fontSize: 12,
    color: '#666',
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  reply: {
    fontSize: 13,
    color: '#1e88e5',
    fontWeight: 'bold',
  },
});
