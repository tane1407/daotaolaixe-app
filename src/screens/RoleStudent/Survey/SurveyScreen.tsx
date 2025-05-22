import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import SurveyCard from './components/SurveyCard';
import CustomText from '@/components/custom_text';
import { COLORS } from '@/shared/constants/Colors';
import { FontFamily, FontSize } from '@/shared/constants/FontStyles';
import CustomHeader from '@/components/custom_header';

const TABS = [
  { key: 'pending', label: 'Chưa đánh giá' },
  { key: 'history', label: 'Lịch sử' },
];

type SurveyItem = {
  id: number;
  teacher?: string;
  status: 'Chưa đánh giá' | 'Hoàn tất đánh giá';
  items?: string[];
  date?: string;
};

const mockSurveysPending: SurveyItem[] = [
  {
    id: 1,
    teacher: 'Thầy Hoàng Văn Trường',
    status: 'Chưa đánh giá',
    items: [
      'Tác phong nền nếp của giáo viên',
      'Chất lượng giảng dạy của giáo viên',
      'Nội dung khác',
    ],
  },
  {
    id: 2,
    teacher: 'Thầy Nguyễn Quốc Việt',
    status: 'Chưa đánh giá',
    items: [
      'Tác phong nền nếp của giáo viên',
      'Chất lượng giảng dạy của giáo viên',
    ],
  },
];

const mockSurveysHistory: SurveyItem[] = [
  {
    id: 3,
    teacher: 'Thầy Hoàng Văn Trường',
    status: 'Hoàn tất đánh giá',
    date: '16:00 - 17/04/2025',
    items: [
      'Tác phong nền nếp của giáo viên',
      'Chất lượng giảng dạy của giáo viên',
      'Nội dung khác đã đánh giá',
    ],
  },
  {
    id: 4,
    teacher: 'Thầy Nguyễn Quốc Việt',
    status: 'Hoàn tất đánh giá',
    date: '09:00 - 10/05/2025',
    items: [
      'Tác phong nền nếp của giáo viên',
      'Chất lượng giảng dạy của giáo viên đã được đánh giá',
    ],
  },
];

const SurveyScreen = () => {
  const [activeTab, setActiveTab] = useState('pending');

  const renderEmptyList = () => (
    <View style={styles.emptyHistory}>
      <CustomText
        text={activeTab === 'pending' ? 'Chưa có đánh giá' : 'Chưa có lịch sử đánh giá'}
        color={COLORS.txtBlack}
        fontFamily={FontFamily.regular}
        fontSize={FontSize.s16}
      />
    </View>
  );

  const data: SurveyItem[] = activeTab === 'pending' ? mockSurveysPending : mockSurveysHistory;

  return (
    <View style={styles.container}>
      {/* Header */}
      <CustomHeader title="Khảo sát" />

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tab,
              activeTab === tab.key ? styles.activeTab : styles.inactiveTab,
            ]}
            onPress={() => setActiveTab(tab.key)}
          >
            <CustomText
              text={tab.label}
              fontFamily={FontFamily.bold}
              fontSize={FontSize.s14}
              color={activeTab === tab.key ? COLORS.primary : COLORS.txtBlack}
              styles={styles.tabLabel}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <SurveyCard
            teacher={item.teacher}
            status={item.status}
            items={item.items}
            date={item.date}
          />
        )}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFBF0',
    paddingTop: 0,
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
  tabs: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 0,
    height: 48,
    backgroundColor: COLORS.white,
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 0,
    height: 48,
  },
  activeTab: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primary,
  },
  inactiveTab: {
    borderBottomWidth: 1,
    borderBottomColor: '#ECD7C5',
  },
  tabLabel: {
  },
  listContent: {
    padding: 16,
    gap: 8,
  },
  emptyHistory: { alignItems: 'center', marginTop: 32 },
});

export default SurveyScreen; 