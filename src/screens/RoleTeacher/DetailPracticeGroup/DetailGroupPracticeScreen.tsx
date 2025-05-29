import React from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import {COLORS} from '@/shared/constants/Colors';
import {CustomHeader} from '@/components/custom_header';
import InfoGroupPractice from './components/info_group_practice';
import StudentInfo from './components/student_info';
import {SpaceHorizontal} from '@/shared/constants/Another';
import Spacer from '@/components/spacer';

const studentInfoData = [
  {key: '1', name: 'Trần Văn Thành', phone: '0462033006149', state: -1},
  {key: '2', name: 'Nguyễn Văn Bình', phone: '0462033006149', state: 2},
  {key: '3', name: 'Lê Quốc Huy', phone: '0462033006149', state: 0},
  {key: '4', name: 'Bùi Thanh Duy', phone: '0462033006149', state: 1},
  {key: '5', name: 'Nguyễn Hữu Nghĩa', phone: '0462033006149', state: 1},
];

export const DetailGroupPracticeScreen = () => {
  return (
    <View style={styles.safeArea}>
      <CustomHeader title="Chi tiết nhóm thực hành" />

      <FlatList
        data={studentInfoData}
        keyExtractor={item => item.key}
        renderItem={({item}) => (
          <StudentInfo
            avatar={
              'https://img.tripi.vn/cdn-cgi/image/width=700,height=700/https://gcs.tripi.vn/public-tripi/tripi-feed/img/482763KuS/anh-mo-ta.png'
            }
            name={item.name}
            phone={item.phone}
            state={item.state}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{padding: SpaceHorizontal}}
        ListHeaderComponent={<InfoGroupPractice />}
        ItemSeparatorComponent={() => <Spacer h={10} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
});
