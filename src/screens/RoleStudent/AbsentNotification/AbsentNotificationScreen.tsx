import React, {useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {moderateVertical} from '@/utils/responsive';
import {COLORS} from '@/shared/constants/Colors';
import {CustomHeader} from '@/components/custom_header';
import {SpaceHorizontal} from '@/shared/constants/Another';
import Spacer from '@/components/spacer';
import {TextInput} from 'react-native-gesture-handler';
import {CustomWideTextInput} from '@/components/custom_wide_txt_input';
import {PickDate} from '@/components/pick_date';
import {useGenericState} from '@/hooks/useGenericState';
import {CustomButtonHaveBgr} from '@/components/custom_button_have_bgr';

export const AbsentNotificationScreen = () => {
  const refInputReason = useRef<TextInput>(null);
  const dateAbsent = useGenericState<Date | null>(null);

  return (
    <View style={styles.container}>
      <CustomHeader title="Thông Báo Vắng" isShowBtnBack={true} />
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

      <CustomButtonHaveBgr text="Gửi" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgr,
  },
  content: {
    flex: 1,
    paddingHorizontal: SpaceHorizontal,
  },
});
