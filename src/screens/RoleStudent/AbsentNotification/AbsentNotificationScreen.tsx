import React, {useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {moderateVertical} from '@/utils/responsive';
import {COLORS} from '@/shared/constants/Colors';
import {CustomHeader} from '@/components/custom_header';
import {SpaceHorizontal} from '@/shared/constants/Another';
import Spacer from '@/components/spacer';
import {CustomTextInput} from '@/screens/Authentication/components/custom_txtInput';
import {CustomButton} from '@/components/custom_btn';
import CalendarIcon from '@/assets/svg/calendar.svg';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {TextInput} from 'react-native-gesture-handler';
import {CustomWideTextInput} from '@/components/custom_wide_txt_input';
import {PickDate} from '@/components/pick_date';
import {useGenericState} from '@/hooks/useGenericState';

export const AbsentNotificationScreen = () => {
  const insets = useSafeAreaInsets();
  const refInputReason = useRef<TextInput>(null);
  const dateAbsent = useGenericState<Date | null>(null);

  return (
    <View style={styles.container}>
      <CustomHeader title="Thông Báo Vắng" isShowBtnBack={false} />
      <Spacer h={15} />
      <View style={styles.content}>
        <View>
          <PickDate
            value={dateAbsent.value}
            onChooseItem={dateAbsent.handleChangeValue}
          />

          <Spacer h={moderateVertical(15)} />

          <CustomWideTextInput
            ref={refInputReason}
            title="Lý do *"
            placeholder="Nhập lý do..."
          />
        </View>
      </View>

      <View
        style={[
          styles.viewWrapBtn,
          {
            paddingBottom: insets.bottom ?? 15,
          },
        ]}>
        <CustomButton title="Gửi" onPress={() => {}} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgrPrimary,
  },
  content: {
    flex: 1,
    paddingHorizontal: SpaceHorizontal,
  },
  viewWrapBtn: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.yellowBorder,
    paddingHorizontal: SpaceHorizontal,
    paddingTop: 15,
  },
});
