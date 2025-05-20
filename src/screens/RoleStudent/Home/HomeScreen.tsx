import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import CustomHeader from '@/components/custom_header';
import CustomText from '@/components/custom_text';
import { imgs } from '@/assets';
import { FontFamily } from '@/shared/constants/FontStyles';

const menuItems = [
  { label: 'Hỏi - Đáp', icon: imgs.icon1 },
  { label: 'Thông báo vắng', icon: imgs.icon2 },
  { label: 'Khảo sát', icon: imgs.icon3 },
  { label: 'Bản đồ vị trí xe', icon: imgs.icon4 },
]; 
export const HomeScreen = () => {
  return (
    <View style={styles.root}>
      <CustomHeader isShowBtnBack={false}>
        <View style={styles.headerInfo}>
          <Image source={imgs.avt} style={styles.avatar} />
          <View>
            <CustomText style={styles.hello}>Chào Thành</CustomText>
            <CustomText style={styles.date}>Thứ hai, ngày 21/04/2025</CustomText>
          </View>
        </View>
      </CustomHeader>

      <ScrollView contentContainerStyle={styles.container}>
        {/* === Menu chức năng === */}
        <View style={styles.menuWrapper}>
          <View style={styles.menuRow}>
            {menuItems.map((item, idx) => (
              <TouchableOpacity style={styles.menuItem} key={idx}>
                <Image source={item.icon} style={styles.menuIcon} />
                <CustomText
                  style={styles.menuLabel}
                  fontFamily={FontFamily.bold}  
                >
                  {item.label}
                </CustomText>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.separator} />
        {/* === Lịch học === */}
        <CustomText style={styles.sectionTitle}>Lịch học</CustomText>

        <View style={styles.lessonCard}>
          <CustomText style={styles.lessonTitle}>Lý thuyết</CustomText>
          <CustomText style={styles.lessonDesc}>Pháp luật về giao thông đường bộ</CustomText>
          <CustomText style={styles.lessonTime}>⏰ 18:00 - 21:00</CustomText>
          <CustomText style={styles.lessonRoom}>🏫 Phòng B.01</CustomText>
        </View>
        <View style={styles.separator} />
        {/* === Hỏi - Đáp === */}
        <CustomText style={styles.sectionTitle}>Hỏi - Đáp</CustomText>
        {Array(3)
          .fill(0)
          .map((_, idx) => (
            <View style={styles.qnaItem} key={idx}>
              <CustomText style={styles.qnaQuestion}>
                Khi học thực hành lái xe, học viên sẽ học những kiến thức cơ bản nào?
              </CustomText>
              <CustomText style={styles.qnaMeta}>
                👤 Hoàng Văn Trường – 📅 21/04/2025
              </CustomText>
              <CustomText style={styles.qnaLink}>Xem trả lời →</CustomText>
            </View>
          ))}
        <View style={styles.separator} />
        {/* === Bản đồ === */}
        <CustomText style={styles.sectionTitle}>Bản đồ vị trí xe</CustomText>
        <View style={styles.mapPlaceholder}>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginTop: -10,        
    paddingBottom: 15,    
    gap: 12,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginTop: 0,         
  },
  hello: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  date: {
    color: '#fff',
    fontSize: 13,
  },
  separator: {
    height: 8,
    backgroundColor: '#FFF6E5', 
    width: '200%',
    alignSelf: 'center',
  },
  menuWrapper: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 16,
  
    marginTop: -15,         
    width: '110%',
    alignSelf: 'center',
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuItem: {
    alignItems: 'center',
    width: '23%',
  },
  menuIcon: {
    width: 48,
    height: 48,
    marginBottom: 6,
  },
  menuLabel: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#B31A1A', // màu đỏ đậm
    marginBottom: 8,
    marginTop: 24,
  },

  lessonCard: {
    backgroundColor: '#FFF5DC',
    padding: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9A00',
    marginBottom: 24,
  },

  lessonTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
    fontSize: 15,
  },

  lessonDesc: {
    marginBottom: 6,
    color: '#333',
  },

  lessonTime: {
    color: '#555',
    marginBottom: 2,
  },

  lessonRoom: {
    color: '#555',
  },
  qnaItem: {
    marginBottom: 16,
    paddingBottom: 8,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  qnaQuestion: {
    marginBottom: 4,
  },
  qnaMeta: {
    fontSize: 12,
    color: 'gray',
  },
  qnaLink: {
    color: '#007bff',
    fontSize: 13,
    marginTop: 4,
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: '#e0e0e0',
    borderRadius: 12,
    marginTop: 12,
  },
});
