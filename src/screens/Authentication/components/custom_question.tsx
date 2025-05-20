import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';
import { imgs } from '@/assets';

interface Question {
  question: string;
  date: string;
}

interface Props {
  item: Question;
}

export default function Question({ item }: Props) {

  return (
      <View style={styles.container}>
        <Text style={styles.question}>{item.question}</Text>
        <View style={styles.row}>
          <Image source={imgs.calendar} style={styles.calendar} />
          <Text style={styles.date}>{item.date}</Text>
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
  row: {
    flexDirection: 'row',
  },
  calendar: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
    marginRight: 4,
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
})