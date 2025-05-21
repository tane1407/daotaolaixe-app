import React, {useState} from 'react';
import {
  FlatList, // thêm dòng này
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
} from 'react-native';


import {Imgs} from '../../../assets/img'; // chỉnh đường dẫn nếu cần

const notifications = [
  {
    id: 1,
    title: 'Đăng ký học thực hành bổ sung',
    content:
      'Hôm nay có 5 xe còn ghế trống để bạn đăng ký học thực hành bổ sung ',
    time: '08:01 - 26/04/2025',
  },
  {
    id: 2,
    title: 'Thông báo lịch học',
    content:
      'Bạn có buổi học lý thuyết “Học phần mềm mô phỏng các tình huống giao thông” vào lúc 18:00 ngày 23/4/2025',
    time: '08:00 - 23/04/2025',
  },
  {
    id: '3',
    title: 'Đánh giá ngay!',
    content: 'Bạn vừa kết thúc môn học lý thuyết “Cấu tạo và sửa chữa thông thường”...',
    time: '15:01 - 17/04/2025',
  },
  {
    id: '4',
    title: 'Thông báo lịch học',
    content: 'Bạn có buổi học lý thuyết “Cấu tạo và sửa chữa thông thường” vào lúc...',
    time: '16:04 - 16/04/2025',
  },
  {
    id: '5',
    title: 'Thời gian bảo lưu khóa học',
    content: 'Bạn đang có khóa học sắp hết thời hạn bảo lưu. Hãy xem xét và đăng ký lại...',
    time: '09:00 - 02/04/2025',
  },
  {
    id: '6',
    title: 'Thời gian bảo lưu khóa học',
    content: 'Bạn đang có khóa học sắp hết thời hạn bảo lưu. Hãy xem xét và đăng ký lại...',
    time: '09:00 - 02/04/2025',
  },
  {
    id: '7',
    title: 'Thời gian bảo lưu khóa học',
    content: 'Bạn đang có khóa học sắp hết thời hạn bảo lưu. Hãy xem xét và đăng ký lại...',
    time: '09:00 - 02/04/2025',
  },
  // Thêm câu hỏi nếu cần
];

const NotificationScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={Imgs.bg}
        style={styles.header}
        resizeMode="cover">
        <TouchableOpacity style={styles.backButton}>
          <Image source={Imgs.back} style={styles.backImg} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thông báo</Text>
      </ImageBackground>

      <FlatList
        contentContainerStyle={styles.content}
        data={notifications}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.card}>
            <View style={styles.leftIcon}>
              <Image
                source={Imgs.notification}
                style={styles.notificationIcon}
              />
            </View>
            <View style={styles.rightContent}>
              <Text style={styles.notificationTitle}>{item.title}</Text>
              <Text style={styles.notificationContent} numberOfLines={2}>
                {item.content}
              </Text>
              <Text style={styles.notificationTime}>{item.time}</Text>
            </View>
          </View>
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
  header: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  backButton: {
    position: 'absolute',
    height: 24,
    width: 24,
    left: 16,
    top: 42,
    zIndex: 10,
  },
  backImg: {
    width: 24,
    height: 24,
  },

  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginTop: 5,
    marginBottom: 5,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 4,
    elevation: 2,
  },

  leftIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFE5E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 4,
  },

  notificationIcon: {
    width: 20,
    height: 20,
  },

  rightContent: {
    flex: 1,
  },

  notificationTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },

  notificationContent: {
    fontSize: 15,
    color: '#555',
    marginBottom: 6,
  },

  notificationTime: {
    fontSize: 12,
    color: '#999',
  },

  notification: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metaText: {
    fontSize: 13,
    color: '#666',
  },
  metaIcon: {
    width: 14,
    height: 14,
    marginRight: 4,
  },
});
