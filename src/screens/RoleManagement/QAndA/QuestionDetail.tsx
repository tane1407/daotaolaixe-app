import { CustomHeader } from '@/components/custom_header';
import CustomText from '@/components/custom_text';
import Answer from '@/screens/Authentication/components/custom_answer';
import QandAItem from '@/screens/Authentication/components/custom_quanda';
import Question from '@/screens/Authentication/components/custom_question';
import React from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

const sampleData = Array.from({ length: 5 }, (_, i) => ({
        id: `${i + 1}`,
        question: `Câu hỏi mẫu số ${i + 1}: Khi học thực hành lái xe, học viên cần lưu ý gì?`,
        author: `Người hỏi ${i + 1}`,
        date: `20/0${(i % 9) + 1}/2025`,
    }));

export const QuestionDetail = () => {

    return (
    <SafeAreaView style={styles.container}>
        <CustomHeader title='Chi tiết hỏi - đáp' />

        <View>
            <View>
                <Question
                    item={{
                        question: 'Câu hỏi: Khi học thực hành lái xe, học viên cần lưu ý gì?',
                        date: '20/01/2025',
                    }}
                />
                <Answer answer='Đây là câu trả lời' />
            </View>
        
        </View>
        <View style={{ flex: 1 }}>
            <CustomText
                text="Các câu hỏi khác"
                styles={styles.text}
            />
        <FlatList
            data={sampleData}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <QandAItem item={item} />}
            contentContainerStyle={{ paddingBottom: 16 }}
            showsVerticalScrollIndicator={false}
        />
        </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  text: {
    marginVertical: 15,
    fontSize: 18,
    fontWeight: 'bold',
    color: 'red',
    marginLeft: 17,
  },
});
