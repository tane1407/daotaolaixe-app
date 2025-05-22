import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import CustomText from '@/components/custom_text';
import { COLORS } from '@/shared/constants/Colors';
import { FontFamily, FontSize } from '@/shared/constants/FontStyles';
import { PersonFilledIcon, CheckmarkCircleFilledPendingIcon, CheckmarkCircleFilledCompletedIcon } from '@/assets';

interface SurveyCardProps {
  teacher?: string;
  status: 'Chưa đánh giá' | 'Hoàn tất đánh giá';
  items?: string[];
  date?: string;
  onPress?: () => void;
}

const STATUS_STYLES = {
  'Chưa đánh giá': {
    textColor: COLORS.txtBlack,
    subtitle: false,
    statusTextFontWeight: FontFamily.regular,
    statusTextSize: FontSize.s16,
    dateTextSize: FontSize.s14,
    dateTextColor: '#858585',
  },
  'Hoàn tất đánh giá': {
    textColor: COLORS.txtBlack,
    subtitle: true,
    statusTextFontWeight: FontFamily.regular,
    statusTextSize: FontSize.s16,
    dateTextSize: FontSize.s14,
    dateTextColor: '#858585',
  },
};

const SurveyCard: React.FC<SurveyCardProps> = ({ teacher, status, items, date, onPress }) => {
  const style = STATUS_STYLES[status] || STATUS_STYLES['Chưa đánh giá'];

  const CheckmarkIconComponent = status === 'Hoàn tất đánh giá'
    ? CheckmarkCircleFilledCompletedIcon
    : CheckmarkCircleFilledPendingIcon;

  return (
    <TouchableOpacity onPress={onPress} disabled={!onPress} style={styles.card}>
      {teacher && (
        <View style={styles.titleSection}>
          <View style={styles.avatar}>
            <PersonFilledIcon width={24} height={24} />
          </View>
          <CustomText
            text={teacher}
            fontFamily={FontFamily.bold}
            fontSize={FontSize.s16}
            color={COLORS.txtBlack}
            styles={{flexGrow: 1}}
          />
        </View>
      )}

      {items && items.length > 0 && (
        <View style={styles.descriptionSection}>
          {items.map((item, idx) => (
            <CustomText
              key={idx}
              text={item}
              fontFamily={FontFamily.regular}
              fontSize={FontSize.s16}
              color={COLORS.txtBlack}
              styles={{lineHeight: FontSize.s16 * 1.5}}
            />
          ))}
        </View>
      )}

      <View style={styles.statusRow}>
        <CheckmarkIconComponent width={24} height={24} />

        <View style={styles.statusTextContent}>
          <CustomText
            text={status}
            fontFamily={style.statusTextFontWeight}
            fontSize={style.statusTextSize}
            color={style.textColor}
            styles={{lineHeight: style.statusTextSize * 1.5, flexShrink: 1}}
          />
          {style.subtitle && date && (
            <CustomText
              text={date}
              fontFamily={FontFamily.regular}
              fontSize={style.dateTextSize}
              color={style.dateTextColor}
              styles={{lineHeight: style.dateTextSize * 1.43, flexShrink: 1}}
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
    padding: 16,
    gap: 16,
    borderWidth: 1,
    borderColor: '#F4E7DC',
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
  avatar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    gap: 4,
    width: 40,
    height: 40,
    backgroundColor: '#E6F3FC',
    borderRadius: 999,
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
  }
});

export default SurveyCard; 