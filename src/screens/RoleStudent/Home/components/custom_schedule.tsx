import React from 'react';
import {View, StyleSheet} from 'react-native';
import CustomText from '@/components/custom_text';
import Spacer from '@/components/spacer';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';
import {TabHomeScheduleTimeIcon, TabHomeScheduleRoomIcon} from '@/assets';
import {SpaceHorizontal} from '@/shared/constants/Another';

interface ScheduleProps {
  title: string;
  description: string;
  time: string;
  room: string;
}

const CustomSchedule = ({title, description, time, room}: ScheduleProps) => {
  return (
    <View style={styles.container}>
      <CustomText
        text={'Lịch học'}
        fontSize={FontSize.s18}
        fontFamily={FontFamily.bold}
        color={COLORS.brown}
        styles={{marginBottom: SpaceHorizontal}}
      />

      <View style={styles.content}>
        <CustomText
          fontSize={16}
          fontFamily={FontFamily.bold}
          color={COLORS.txtBlack}>
          {title}
        </CustomText>

        <Spacer h={4} />

        <CustomText
          fontSize={14}
          fontFamily={FontFamily.regular}
          color={COLORS.txtBlack}>
          {description}
        </CustomText>

        <Spacer h={8} />

        <View style={styles.row}>
          <TabHomeScheduleTimeIcon size={18} />
          <Spacer w={6} />
          <CustomText text={time} fontSize={FontSize.s14} />
        </View>

        <Spacer h={6} />

        <View style={styles.row}>
          <TabHomeScheduleRoomIcon size={18} />
          <Spacer w={6} />
          <CustomText text={room} fontSize={FontSize.s14} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    padding: SpaceHorizontal,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  content: {
    backgroundColor: COLORS.yellow1,
    padding: 8,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default CustomSchedule;
