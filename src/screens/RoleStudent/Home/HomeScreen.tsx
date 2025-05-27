import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import HomeMenuRow from '@/screens/RoleStudent/Home/components/home_menu_row';
import CustomSchedule from '@/screens/RoleStudent/Home/components/custom_schedule';
import {SomeQuestionAndAnswer} from '@/screens/RoleStudent/Home/components/some_question_and_answer';
import Spacer from '@/components/spacer';
import {COLORS} from '@/shared/constants/Colors';
import {
  TabHomeAbsenceIcon,
  TabHomeMapIcon,
  TabHomeQandAIcon,
  TabHomeSurveyIcon,
} from '@/assets';
import {CustomHomeHeader} from './components/custom_home_header';
import {CustomMapCar} from './components/custom_map_car';
import {SCREEN_NAMES_STACK_STUDENT} from '@/shared/constants/ScreenNames';

const menuItems = [
  {
    label: 'Hỏi - Đáp',
    icon: TabHomeQandAIcon,
    screenName: SCREEN_NAMES_STACK_STUDENT.QandA,
  },
  {
    label: `Thông báo\nvắng`,
    icon: TabHomeAbsenceIcon,
    screenName: SCREEN_NAMES_STACK_STUDENT.AbsentNotification,
  },
  {
    label: 'Khảo sát',
    icon: TabHomeSurveyIcon,
    screenName: SCREEN_NAMES_STACK_STUDENT.Survey,
  },
  {
    label: `Bản đồ vị\ntrí xe`,
    icon: TabHomeMapIcon,
    screenName: SCREEN_NAMES_STACK_STUDENT.Home,
  },
];

export const HomeScreen = () => {
  return (
    <ScrollView
      contentContainerStyle={styles.root}
      showsVerticalScrollIndicator={false}
      overScrollMode="never">
      <CustomHomeHeader date="Thứ hai, ngày 21/04/2025" />

      <HomeMenuRow menuItems={menuItems} />
      <Spacer h={12} />

      <CustomSchedule
        title="Lý thuyết"
        description="Pháp luật về giao thông đường bộ"
        time="18:00 - 21:00"
        room="Phòng B.01"
      />

      <Spacer h={12} />

      <SomeQuestionAndAnswer />
      <Spacer h={12} />

      <CustomMapCar />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: COLORS.bgr,
  },
});
