import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import HomeMenu from '@/screens/RoleStudent/Home/components/HomeMenu';
import CustomSchedule from '@/screens/RoleStudent/Home/components/custom_schedule';
import CustomQandA from '@/screens/RoleStudent/Home/components/custom_qanda';
import CustomText from '@/components/custom_text';
import Spacer from '@/components/spacer';
import { COLORS } from '@/shared/constants/Colors';
import { FontFamily } from '@/shared/constants/FontStyles';
import { imgs, TabHomeAbsenceIcon, TabHomeMapIcon, TabHomeQandAIcon, TabHomeSurveyIcon } from '@/assets';
import CustomHomeHeader from '@/screens/RoleStudent/Home/components/CustomHomeHeader';

export const HomeScreen = () => {
  const menuItems = [
    { label: 'Hỏi - Đáp', icon: TabHomeQandAIcon },
    { label: 'Thông báo vắng', icon: TabHomeAbsenceIcon },
    { label: 'Khảo sát', icon: TabHomeSurveyIcon },
    { label: 'Bản đồ vị trí xe', icon: TabHomeMapIcon },
   
  ];
  const questionsGroup1 = [
    { question: "Khi học thực hành lái xe, học viên sẽ học những kiến thức cơ bản nào?", user: "Hoàng Văn Trường", date: "21/04/2025" },
    { question: "Khi học thực hành lái xe, học viên sẽ học những kiến thức cơ bản nào?", user: "Hoàng Văn Trường", date: "21/04/2025" },
    { question: "Khi học thực hành lái xe, học viên sẽ học những kiến thức cơ bản nào?", user: "Hoàng Văn Trường", date: "21/04/2025" }
  ];
  return (
    <ScrollView style={styles.root}>
      <CustomHomeHeader
        avatarUrl={imgs.avatar}  
        name="Chào Thành"
        date="Thứ hai, ngày 21/04/2025"
        notificationCount={4} 
        isShowBtnBack={false} />
      
      <HomeMenu menuItems={menuItems} />

      <View style={styles.container}>
        {/* === LỊCH HỌC === */}
        <Spacer h={10} />
        <View style={styles.card}>
          <CustomText styles={styles.sectionTitle}>Lịch học</CustomText>
          <Spacer h={8} />
          <CustomSchedule
            title="Lý thuyết"
            description="Pháp luật về giao thông đường bộ"
            time="18:00 - 21:00"
            room="Phòng B.01"
          />
        </View>

        <Spacer h={12} />

        {/* === HỎI ĐÁP === */}
        <View style={styles.card}>
          <CustomQandA sectionTitle="Hỏi - Đáp" questions={questionsGroup1} />    
        </View>
        <Spacer h={12} />

        {/* === BẢN ĐỒ === */}
        <View style={styles.card}>
          <CustomText styles={styles.sectionTitle}>Bản đồ vị trí xe</CustomText>
          <Spacer h={8} />
          <View style={styles.mapPlaceholder} />
        </View>

        <Spacer h={24} />
     
    </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    backgroundColor:COLORS.backgorund,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  card: {
    backgroundColor: COLORS.white,
    padding: 16,
    width: '110%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  sectionTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 18,
    color: COLORS.brown,
  },
  mapPlaceholder: {
    height: 200,
    borderRadius: 12,
  },
});
