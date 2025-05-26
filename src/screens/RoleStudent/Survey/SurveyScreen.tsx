import React from 'react';
import {View, StyleSheet} from 'react-native';
import {COLORS} from '@/shared/constants/Colors';
import CustomHeader from '@/components/custom_header';
import {SlideTabView} from '@/components/slide_tab';
import {ListSurveyNotYetReview} from './components/list_survey_not_yet_review';
import {ListHistorySurvey} from './components/list_history_survey';

const SurveyScreen = () => {
  return (
    <View style={styles.container}>
      <CustomHeader title="Khảo sát" />

      <SlideTabView Tabs={['Chưa đánh giá', 'Lịch sử']}>
        <View style={{flexGrow: 1}}>
          <ListSurveyNotYetReview />
        </View>
        <View>
          <ListHistorySurvey />
        </View>
      </SlideTabView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgrPrimary,
    paddingTop: 0,
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
});

export default SurveyScreen;
