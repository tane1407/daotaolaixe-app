import {StyleSheet, View} from 'react-native';
import CustomText from './custom_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';
import {useMemo} from 'react';

interface DotAndTxtProps {
  label: string;
  status: 'success' | 'pending' | 'failed';
}

export const DotAndTxt = ({label, status}: DotAndTxtProps) => {
  const styleColor = useMemo(() => {
    switch (status) {
      case 'success':
        return COLORS.green;
      case 'pending':
        return COLORS.primary;
      case 'failed':
        return COLORS.red;
      default:
        return COLORS.green;
    }
  }, [status]);

  return (
    <View style={styles.statusRow}>
      <View style={[styles.dot, {backgroundColor: styleColor}]} />
      <CustomText
        fontFamily={FontFamily.bold}
        fontSize={FontSize.s12}
        text={label}
        styles={{
          color: styleColor,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    aspectRatio: 1,
    borderRadius: 100,
    marginRight: 4,
  },
});
