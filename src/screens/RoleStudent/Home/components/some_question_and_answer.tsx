import React from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import CustomText from '@/components/custom_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';
import {sampleData} from '@/shared/Student_QuestionDetail/fakeQnA';
import QandAItem from '../../QandADetail/components/custom_QandA';
import Divider from '@/components/divider';
import {SpaceHorizontal} from '@/shared/constants/Another';

export const SomeQuestionAndAnswer = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={sampleData}
        keyExtractor={item => item.id}
        renderItem={({item}) => <QandAItem item={item} />}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <CustomText
            text={'Hỏi - Đáp'}
            fontSize={FontSize.s18}
            fontFamily={FontFamily.bold}
            color={COLORS.brown}
            styles={{marginBottom: 15}}
          />
        }
        ItemSeparatorComponent={() => <Divider style={{marginVertical: 10}} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    padding: SpaceHorizontal,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
});
