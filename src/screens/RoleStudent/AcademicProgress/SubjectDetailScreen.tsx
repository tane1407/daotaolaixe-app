import {CustomHeader} from '@/components/custom_header';
import CustomText from '@/components/custom_text';
import SubjectInfo from './components/SubjectInfo';
import React from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import TestHistoryItem from './components/TestHistoryItem';
import {imgs} from '@/assets';
import {Image} from 'react-native';

const subjectData = {
  title:
    'Đạo đức, văn hóa giao thông và phòng chống tác hại của rượu bia; kỹ năng phòng cháy, chữa cháy và cứu nạn, cứu hộ',
  teacher: 'Thầy Hoàng Văn Trường',
  examDate: '07/05/2025',
  score: 9,
  status: 'Đạt',
  notes: 'Nếu có ghi chú thì hiện, không có thì ẩn phần ghi chú',
};

const testHistory = [
  {
    id: '1',
    date: '03/05/2025',
    lan: 'Lần 1',
    course: 'Khóa học K112',
    score: 4,
    status: 'Chưa đạt',
  },
  {
    id: '2',
    date: '07/05/2025',
    lan: 'Lần 2',
    course: 'Khóa học K112',
    score: 9,
    status: 'Đạt',
  },
];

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
      {/* Thêm Divider ở đây */}
      <View style={styles.divider} />
      <View style={styles.section}>
        <View style={styles.row}>
          <Image source={imgs.iconDocument} style={styles.icon} />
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
