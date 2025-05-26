import {CustomHeader} from '@/components/custom_header';
import CustomText from '@/components/custom_text';
import SubjectInfo from './components/subject_Info';
import React from 'react';
import {View, StyleSheet, FlatList, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import ItemTestHistory from './components/test_history_item';
import {DocumentTexClockFilledIcon} from '@/assets';
import {subjectData, testHistory} from '@/shared/mock/fakeSubjectDetail';
import Divider from '@/components/divider';
import {SpaceHorizontal} from '@/shared/constants/Another';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';

export const SubjectDetailScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['right', 'bottom', 'left']}>
      <CustomHeader title="Chi tiết môn học" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{padding: SpaceHorizontal}}>
        <SubjectInfo
          subject={subjectData.title}
          teacher={subjectData.teacher}
          date={subjectData.examDate}
          score={subjectData.score}
          status={subjectData.status}
          note={subjectData.notes}
        />

        <Divider style={{marginVertical: 16}} />

        <View style={styles.row}>
          <DocumentTexClockFilledIcon style={styles.icon} />
          <CustomText
            text="Lịch sử kiểm tra"
            color={COLORS.blue}
            fontSize={FontSize.s16}
            fontFamily={FontFamily.bold}
          />
        </View>

        <FlatList
          data={testHistory.reverse()}
          renderItem={({item}) => (
            <ItemTestHistory
              date={item.date}
              lan={item.lan}
              course={item.course}
              score={0}
              status={item.status}
            />
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex: 1,
  },
  section: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#F4E7DC',
    marginHorizontal: 16,
  },
});
