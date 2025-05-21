import { CustomHeader } from '@/components/custom_header';
import CustomText from '@/components/custom_text';
import Answer from '@/screens/RoleStudent/QuestionDetail/components/custom_answer';
import QandAItem from '@/screens/RoleStudent/QuestionDetail/components/custom_quanda';
import Question from '@/screens/RoleStudent/QuestionDetail/components/custom_question';
import { sampleData } from '@/shared/Student_QuestionDetail/fakeQnA';
import React from 'react';
import {StyleSheet, FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';


export const QuestionDetail = () => {

    return (
     <SafeAreaView style={styles.container}>
      <FlatList
        data={sampleData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <QandAItem item={item} />}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <CustomHeader title="Chi tiết hỏi - đáp" />
            <Question
              item={{
                question: 'Câu hỏi: Khi học thực hành lái xe, học viên cần lưu ý gì?',
                date: '20/01/2025',
              }}
            />
            <Answer answer=''/>
            <CustomText text="Các câu hỏi khác" styles={styles.text} />
          </>
        }
        contentContainerStyle={{ paddingBottom: 16 }}
      />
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
