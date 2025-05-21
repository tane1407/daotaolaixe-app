import {CustomHeader} from '@/components/custom_header';
import CustomText from '@/components/custom_text';
import SubjectInfo from './components/subject_Info';
import React from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import TestHistoryItem from './components/test_history_item';
import {DocumentTexClockFilledIcon} from '@/assets';
import {
  subjectData,
  testHistory,
} from '@/shared/Student_SubjectDetail/fakeSubjectDetail';

export const SubjectDetailScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['right', 'bottom', 'left']}>
      <CustomHeader title="Chi tiết môn học" />
      <View style={styles.section}>
        <SubjectInfo
          subject={subjectData.title}
          teacher={subjectData.teacher}
          date={subjectData.examDate}
          score={subjectData.score}
          status={subjectData.status}
          note={subjectData.notes}
        />
      </View>
      <View style={styles.divider} />
      <View style={styles.section}>
        <View style={styles.row}>
          <DocumentTexClockFilledIcon style={styles.icon} />
          <CustomText text="Lịch sử kiểm tra" styles={styles.historyTitle} />
        </View>
        <FlatList
          data={testHistory.reverse()}
          keyExtractor={item => item.id}
          renderItem={({item}) => <TestHistoryItem item={item} />}
        />
      </View>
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
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  historyTitle: {
    fontWeight: 'bold',
    color: '#007BFF',
    fontSize: 16,
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#F4E7DC',
    marginHorizontal: 16,
  },
});
