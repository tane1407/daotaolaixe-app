import React from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import CustomText from '@/components/custom_text';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {
  PersonFilledIcon,
  CheckmarkCircleFilledPendingIcon,
  CheckmarkCircleFilledCompletedIcon,
} from '@/assets';
import { SpaceHorizontal } from '@/shared/constants/Another';

interface SurveyCardProps {
  teacher?: string;
  isReviewDone: boolean;
  listReview?: string[];
  date?: string;
  onPress?: () => void;
}


const SurveyCard = ({
  teacher,
  isReviewDone,
  listReview,
  date,
  onPress,
}: SurveyCardProps) => {

  const CheckmarkIconComponent =
    isReviewDone
      ? CheckmarkCircleFilledCompletedIcon
      : CheckmarkCircleFilledPendingIcon;

  return (
    <TouchableOpacity onPress={onPress} disabled={!onPress} style={styles.card}>
      {teacher && (
        <View style={styles.titleSection}>
          <PersonFilledIcon size={38} />
          <CustomText
            text={teacher}
            fontFamily={FontFamily.bold}
            fontSize={FontSize.s16}
          />
        </View>
      )}

      {listReview && listReview?.length > 0 && (
        <View style={styles.descriptionSection}>
          {listReview.map((item, index) => (
            <CustomText
              key={index}
              text={item}
              fontFamily={FontFamily.regular}
              fontSize={FontSize.s16}
            />
          ))}
        </View>
      )}

      <View style={styles.statusRow}>
        <CheckmarkIconComponent size={24} />

        <View style={styles.statusTextContent}>
          <CustomText
            text={isReviewDone ? 'Hoàn tất đánh giá' : 'Chưa đánh giá'}
            fontSize={FontSize.s16}
          />
          {date && isReviewDone && (
            <CustomText
              text={date}
              fontFamily={FontFamily.regular}
              fontSize={FontSize.s16}
              color={COLORS.txtGray}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: SpaceHorizontal,
    gap: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 16,
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F4E7DC',
  },
  descriptionSection: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    padding: 0,
    gap: 8,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    gap: 8,
    borderTopColor: '#F4E7DC',
    borderTopWidth: 1,
  },
  statusTextContent: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 0,
    flexGrow: 1,
  },
});

export default SurveyCard;
