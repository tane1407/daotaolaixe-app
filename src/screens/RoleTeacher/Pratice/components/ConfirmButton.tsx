import React from 'react';
import {TouchableOpacity, StyleSheet, View} from 'react-native';
import CustomText from '@/components/custom_text';
import {COLORS} from '@/shared/constants/Colors';

interface ConfirmButtonProps {
  onPress: () => void;
  title?: string;
}

const ConfirmButton = ({onPress, title = 'Xác nhận'}: ConfirmButtonProps) => {
  return (
    <View style={styles.layout}>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <CustomText color={COLORS.white} fontSize={16}>
          {title}
        </CustomText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  layout: {
    borderTopWidth: 1,
    borderColor: COLORS.border2,
    height: 85,
    backgroundColor: COLORS.white,
  },
  button: {
    backgroundColor: COLORS.brown,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
  },
});

export default ConfirmButton;
