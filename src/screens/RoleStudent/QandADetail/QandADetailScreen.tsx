import {CustomHeader} from '@/components/custom_header';
import CustomText from '@/components/custom_text';
import Divider from '@/components/divider';
import {FloatingButton} from '@/components/floating_button';
import Spacer from '@/components/spacer';
import QandAItem from '@/screens/RoleStudent/QandADetail/components/custom_QandA';
import Question from '@/screens/RoleStudent/QandADetail/components/custom_question';
import {SpaceHorizontal} from '@/shared/constants/Another';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {fake_answer} from '@/shared/Student_QuestionDetail/fakeAnswer';
import {sampleData} from '@/shared/Student_QuestionDetail/fakeQnA';
import React from 'react';
import {StyleSheet, FlatList, View} from 'react-native';

const QuestionHeader = () => {
  return (
    <View>
      <Question
        item={{
          question: 'Khi học thực hành lái xe, học viên cần lưu ý gì?',
          date: '20/01/2025',
        }}
      />
      <CustomText text={fake_answer} />
      <Spacer h={30} />
      <CustomText
        text="Các câu hỏi khác"
        fontFamily={FontFamily.bold}
        fontSize={FontSize.s18}
        color={COLORS.brown}
      />
      <Spacer h={10} />
    </View>
  );
};

export const QandADetailScreen = () => {
  return (
    <View style={styles.container}>
      <CustomHeader title="Chi tiết hỏi - đáp" />
      <FlatList
        data={sampleData}
        keyExtractor={item => item.id}
        renderItem={({item}) => <QandAItem item={item} />}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<QuestionHeader />}
        contentContainerStyle={{padding: SpaceHorizontal}}
        ItemSeparatorComponent={() => <Divider style={{marginVertical: 10}} />}
      />

      <FloatingButton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
});
