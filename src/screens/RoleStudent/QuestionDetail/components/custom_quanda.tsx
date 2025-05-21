import { ArrowRightIcon, CalendarIcon, DotIcon, PersonChatIcon } from '@/assets';
import { ArrayRole } from '@/redux/slices/role_slice';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';

interface QandA {
  id: string;
  question: string;
  author: string;
  date: string;
}

interface Props {
  item: QandA;
}

export default function QandAItem({ item }: Props) {

  return (
      <View style={styles.container}>
        <Text style={styles.question}>{item.question}</Text>
        <View style={styles.metaRow}>
          <PersonChatIcon marginRight = {5} />
          <Text style={styles.author}>{item.author}</Text>
          <DotIcon size = {5} marginHorizontal = {10}/>
          <CalendarIcon marginRight = {5} />
          <Text style={styles.date}>{item.date}</Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.reply}>Trả lời</Text>
          <ArrowRightIcon size = {12} marginHorizontal = {5}/>
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 12,
    marginHorizontal: 7,
    borderColor: '#f0e9d9',
    borderBottomWidth: 1,
  },
  question: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 8,
    color: '#000',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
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
