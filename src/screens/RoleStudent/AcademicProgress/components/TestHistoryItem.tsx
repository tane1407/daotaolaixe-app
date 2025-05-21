import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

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
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.attempt}>{item.lan}</Text>
      </View>

      <View style={styles.timelineContainer}>
        <View style={styles.timelineLine} />
        <View style={styles.bullet} />
      </View>

      <View style={styles.right}>
        <Text style={styles.course}>{item.course}</Text>
        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Điểm kiểm tra:</Text>
          <Text style={styles.score}> {item.score}</Text>
        </View>

        <View style={styles.statusRow}>
          <View
            style={[styles.dot, isPassed ? styles.greenDot : styles.redDot]}
          />
          <Text
            style={[
              styles.statusText,
              isPassed ? styles.passed : styles.failed,
            ]}>
            {item.status}
          </Text>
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
  passed: {
    color: 'green',
  },
  failed: {
    color: 'red',
  },
});
