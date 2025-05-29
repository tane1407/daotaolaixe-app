import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import CustomText from '@/components/custom_text';
import {FontFamily} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';
import {RowText} from '@/components/row_text';
import Spacer from '@/components/spacer';
import {SpaceHorizontal} from '@/shared/constants/Another';
import ScaleButton from '@/components/scale_button';

interface ItemPracticesProps {
  name: string;
  time: string;
  course: string;
  license: string;
  plate: string;
  onChooseItem?: (id: number) => void;
}
export const ItemPractice = ({
  name,
  time,
  course,
  license,
  plate,
}: ItemPracticesProps): React.JSX.Element => {
  const [isChoosen, setIsChoosen] = useState(false);
  return (
    <ScaleButton
      onPress={() => {
        setIsChoosen(!isChoosen);
      }}>
      <View
        style={[
          styles.card,
          {borderColor: isChoosen ? COLORS.primary : COLORS.border},
        ]}>
        <CustomText text={name} fontFamily={FontFamily.bold} />
        <Spacer h={10} />

        <RowText
          label={'Thời gian đăng ký: '}
          value={time}
          valueStyle={{fontFamily: FontFamily.bold, color: COLORS.blue1}}
        />

        <RowText label={'Khóa học: '} value={course} />

        <RowText
          label={'Hạng xe: '}
          value={license}
          valueStyle={{fontFamily: FontFamily.bold}}
        />

        <RowText
          label={'Biển số: '}
          value={plate}
          containerStyle={{marginBottom: 0}}
        />
      </View>
    </ScaleButton>
  );
};
const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SpaceHorizontal,
  },
});
