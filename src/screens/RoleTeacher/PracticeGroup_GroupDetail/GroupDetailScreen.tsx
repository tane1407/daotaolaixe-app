import React from 'react';
import {View,StyleSheet,FlatList,SafeAreaView,ScrollView} from 'react-native';
import CustomText from '@/components/custom_text';
import { FontFamily, FontSize } from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import { CustomHeader } from '@/components/custom_header';
import InfoRow from './components/info_row';
import Spacer from '@/components/spacer';
import {normalize,scaleVertical,moderateVertical} from '@/utils/responsive';
import StudentInfo from './components/student_info';
import PeopleIcon from '@/assets/svg/people.svg';

const groupData = {
  year: '46001K112B1001',
  group: '1',
  rank: 'B',
  car_number: '75A-312.14',
  day: '21/04/2025',
  time: '18:00 - 21:00',
  student_number: '4/4',
};

const groupItemsData = [
  { key: 'group', label: 'Nhóm:', value: groupData.group },
  { key: 'rank', label: 'Hạng GPLX:', value: groupData.rank },
  { key: 'car_number', label: 'Biển số xe:', value: groupData.car_number },
  { key: 'day', label: 'Ngày dạy:', value: groupData.day },
  { key: 'time', label: 'Thời gian:', value: groupData.time },
  {
    key: 'student_number',
    label: 'Số lượng học viên:',
    value: groupData.student_number,
  },
];

const studentInfoData = [
  { key: '1', name: 'Trần Văn Thành', phone: '0462033006149', state: 0 },
  { key: '2', name: 'Nguyễn Văn Bình', phone: '0462033006149', state: 0 },
  { key: '3', name: 'Lê Quốc Huy', phone: '0462033006149', state: 0 },
  { key: '4', name: 'Bùi Thanh Duy', phone: '0462033006149', state: 1 },
  { key: '5', name: 'Nguyễn Hữu Nghĩa', phone: '0462033006149', state: 2 },
];

export const GroupDetailScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <CustomHeader title="Chi tiết nhóm thực hành" isShowBtnBack={false} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.box}>
          <CustomText
            fontSize={FontSize.s18}
            color={COLORS.txtBlack}
            text={`Khoá ${groupData.year}`}
            fontFamily={FontFamily.bold}
          />

          <Spacer h={moderateVertical(10)} />

          <FlatList
            data={groupItemsData}
            keyExtractor={(item) => item.key}
            renderItem={({ item }) => (
              <InfoRow label={item.label} value={item.value} />
            )}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>

        <View style={styles.box}>
          <View style={styles.studentHeader}>
            <PeopleIcon width={20} height={20} />
            <CustomText
              fontSize={FontSize.s18}
              color={COLORS.blue}
              text="  Danh sách học viên"
              fontFamily={FontFamily.bold}
              
            />
          </View>

          <FlatList
            data={studentInfoData}
            keyExtractor={(item) => item.key}
            renderItem={({ item }) => (
              <StudentInfo
                avatar
                name={item.name}
                phone={item.phone}
                state={item.state}
              />
            )}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContainer: {
    padding: normalize(10),
    paddingBottom: 24,
  },
  box: {
    backgroundColor: COLORS.white,
    padding: normalize(14),
    borderRadius: normalize(12),
    marginBottom: moderateVertical(4),
  },
  separator: {
    height: scaleVertical(0.5),
    marginVertical: 1,
  },
  studentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateVertical(5),
  },
  studentTitle: {
    marginLeft: 8,
  },
});
