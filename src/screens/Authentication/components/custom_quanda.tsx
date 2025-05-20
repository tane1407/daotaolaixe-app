import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';
import { imgs } from '@/assets';
import CustomText from '@/components/custom_text';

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
          <Image source={imgs.question} style={styles.person} />
          <Text style={styles.author}>{item.author}</Text>
          <Image source={imgs.dot} style={styles.dotIcon} />
          <Image source={imgs.calendar} style={styles.calendar} />
          <Text style={styles.date}>{item.date}</Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.reply}>Trả lời</Text>
          <Image source={imgs.arrow_right} style={styles.arrow} />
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
  calendar: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
    marginRight: 4,
    marginLeft: 5,
  },
  person: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
    marginRight: 4,
  },
  dotIcon: {
    width: 4,
    height: 4,
    resizeMode: 'contain',
    marginHorizontal: 6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-start', // căn trái
    alignItems: 'center',
  },
  arrow: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
    marginLeft: 4, // hoặc marginRight: 4 nếu đảo vị trí icon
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
