import { fake_answer } from '@/shared/Student_QuestionDetail/fakeAnswer';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  answer: string;
}

export default function Answer({ answer }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{fake_answer}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 10,
    marginHorizontal: 7,
  },
  text: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 8,
    color: '#000',
  },
});