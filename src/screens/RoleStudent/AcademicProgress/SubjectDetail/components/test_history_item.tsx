import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import React from 'react';
import {View, StyleSheet} from 'react-native';
import CustomText from '@/components/custom_text';

interface Props {
  item: {
    date: string;
    lan: string;
    course: string;
    score: number;
    status: string;
  };
}

export default function TestHistoryItem({item}: Props) {
  const isPassed = item.status === 'Đạt';

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <CustomText text={item.date} styles={styles.date} />
        <CustomText text={item.lan} styles={styles.attempt} />
      </View>

      <View style={styles.timelineContainer}>
        <View style={styles.timelineLine} />
        <View style={styles.bullet} />
      </View>

      <View style={styles.right}>
        <CustomText text={item.course} styles={styles.course} />
        <View style={styles.scoreRow}>
          <CustomText text="Điểm kiểm tra:" styles={styles.scoreLabel} />
          <CustomText text={item.score.toString()} styles={styles.score} />
        </View>

        <View style={styles.statusRow}>
          <View
            style={[styles.dot, isPassed ? styles.greenDot : styles.redDot]}
          />
          <CustomText
            text={item.status}
            styles={{
              ...styles.statusText,
              color: isPassed ? 'green' : 'red',
            }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: 0,
    position: 'relative',
    minHeight: 50,
  },
  left: {
    width: 100,
    alignItems: 'center',
    paddingRight: 16,
    paddingVertical: 8,
  },
  timelineContainer: {
    width: 3,
    alignItems: 'center',
    position: 'absolute',
    left: 100,
    top: 0,
    bottom: 0,
  },
  timelineLine: {
    width: 3,
    backgroundColor: '#F4E7DC',
    position: 'absolute',
    top: 14,
    bottom: -10,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F2A000',
    zIndex: 1,
    position: 'absolute',
    left: -3,
    top: 10,
  },
  date: {
    fontSize: FontSize.s14,
    color: '#858585',
    marginBottom: 2,
  },
  attempt: {
    fontSize: FontSize.s14,
    color: '#888',
  },
  right: {
    flex: 1,
    paddingLeft: 16,
    paddingVertical: 8,
  },
  course: {
    fontSize: FontSize.s16,
    marginBottom: 2,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scoreLabel: {
    fontSize: FontSize.s16,
  },
  score: {
    fontSize: FontSize.s16,
    fontFamily: FontFamily.bold,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  greenDot: {
    backgroundColor: 'green',
  },
  redDot: {
    backgroundColor: 'red',
  },
  statusText: {
    fontWeight: 'bold',
    fontSize: FontSize.s12,
  },
});
