import CustomText from '@/components/custom_text';
import Spacer from '@/components/spacer';
import {SpaceHorizontal} from '@/shared/constants/Another';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {StyleSheet, View} from 'react-native';

export const CustomMapCar = () => {
  return (
    <View style={styles.card}>
      <CustomText
        text={'Bản đồ vị trí xe'}
        fontSize={FontSize.s18}
        fontFamily={FontFamily.bold}
        color={COLORS.brown}
        styles={{marginBottom: 15}}
      />

      <Spacer h={8} />
      <View style={styles.mapPlaceholder} />
    </View>
  );
};
const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: SpaceHorizontal,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  mapPlaceholder: {
    height: 200,
    borderRadius: 12,
  },
});
