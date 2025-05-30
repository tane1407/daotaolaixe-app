import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import {ItemNotification} from './components/item_notification';
import {CustomHeader} from '@/components/custom_header';
import Spacer from '@/components/spacer';
import {SpaceHorizontal} from '@/shared/constants/Another';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {SCREEN_NAMES_STACK_STUDENT} from '@/shared/constants/ScreenNames';

const notifications = [
  {
    id: 1,
    title: 'Đăng ký học thực hành bổ sung',
    content: 'Hôm nay có 5 xe còn ghế trống để bạn đăng ký học thực hành bổ sung. Xem và đăng ký học để đảm bảo tiến độ học lái trong khóa học.',
    time: '08:01 - 26/04/2025',
  },
  {
    id: 2,
    title: 'Thông báo lịch học',
    content: 'Bạn có buổi học lý thuyết “Học phần mềm mô phỏng các tình huống giao thông” vào lúc 18:00 ngày 23/4/2025',
    time: '08:00 - 23/04/2025',
  },
  {
    id: 3,
    title: 'Đánh giá ngay!',
    content: 'Bạn vừa kết thúc môn học lý thuyết “Cấu tạo và sửa chữa thông thường” với giáo viên Hoàng Văn Trường. Hãy đánh giá ngay!',
    time: '15:01 - 17/04/2025',
  },
  {
    id: 4,
    title: 'Thông báo lịch học',
    content: 'Bạn có buổi học lý thuyết “Cấu tạo và sửa chữa thông thường” vào lúc 18:00 ngày 16/4/2025',
    time: '16:04 - 16/04/2025',
  },
  {
    id: 5,
    title: 'Thời gian bảo lưu khóa học',
    content: 'Bạn đang có khóa học sắp hết thời hạn bảo lưu. Hãy xem xét và đăng ký học lại trước ngày 12/04/2025 để đảm bảo hoàn thành khóa học đúng hạn.',
    time: '09:00 - 02/04/2025',
  },
];

export const NotificationScreen = () => {
    const navigation = useNavigation<NavigationProp<any>>();
  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="Thông báo" />
      <FlatList
       showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.layout}
        data={notifications}
        keyExtractor={item => item.id.toString()}
        ItemSeparatorComponent={() => <Spacer h={8}/>}
        renderItem={({item}) => (
          <ItemNotification
            title={item.title}
            content={item.content}
            time={item.time}
             onPress={() =>
              navigation.navigate(SCREEN_NAMES_STACK_STUDENT.NotificationDetail, {
                notification: item, //change
              })
            }
          />
        )}
      />
    </SafeAreaView>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F1',
  },
  layout: {
    paddingHorizontal: SpaceHorizontal,
    paddingVertical: 12,
  },
});
//Notification
