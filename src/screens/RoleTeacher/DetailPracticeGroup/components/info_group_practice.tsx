import React from 'react';
import {View, StyleSheet} from 'react-native';
import CustomText from '@/components/custom_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';
import Spacer from '@/components/spacer';
import {RowText} from '@/components/row_text';
import {PeopleIcon} from '@/assets';
import Divider from '@/components/divider';

const InfoGroupPractice = () => {
  return (
    <View>
      <CustomText
        text="Khóa 46001K112B1001"
        fontSize={FontSize.s18}
        fontFamily={FontFamily.bold}
      />
      <Spacer h={15} />

      <RowText label="Nhóm: " value={'1'} />
      <RowText label="Hạng GPLX: " value={'B'} />

      <RowText label="Biển số xe: " value={'75A-312.14'} />

      <RowText
        label="Ngày dạy: "
        value={'21/04/2025'}
        valueStyle={{fontFamily: FontFamily.bold, color: COLORS.blue}}
      />
      <RowText
        label="Thời gian: "
        value={'18:00 - 21:00'}
        valueStyle={{fontFamily: FontFamily.bold}}
      />
      <RowText
        label="Số lượng học viên: "
        value={'4/4'}
        containerStyle={{marginBottom: 0}}
      />

      <Divider style={{marginVertical: 15}} />

      <View style={styles.studentHeader}>
        <PeopleIcon size={20} />
        <CustomText
          fontSize={FontSize.s18}
          color={COLORS.blue}
          text="  Danh sách học viên"
          fontFamily={FontFamily.bold}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  studentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
});

export default InfoGroupPractice;
