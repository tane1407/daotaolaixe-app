import React from 'react';
import {Modal, View, StyleSheet} from 'react-native';
import CustomText from '@/components/custom_text';
import {COLORS} from '@/shared/constants/Colors';
import {SuccessIcon} from '@/assets';
import {FontSize, FontFamily} from '@/shared/constants/FontStyles';

interface SuccessModalProps {
  visible: boolean;
  onClose: () => void;
  message?: string;
}

const SuccessModal = ({
  visible,
  onClose,
  message = 'Xác nhận đăng ký học thực hành bổ sung thành công!',
}: SuccessModalProps) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.iconbg}>
            <SuccessIcon width={40} height={40} />
          </View>
            <CustomText styles={{textAlign: 'center'}} fontSize={FontSize.s16} fontFamily={FontFamily.bold}>
              {message}
            </CustomText>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: 312,
    height: 184,
    backgroundColor: COLORS.white,
    padding: 24,
    borderRadius: 28,
    alignItems: 'center',
  },
  iconbg: {
    width: 72,
    height: 72,
    borderRadius: 300,
    backgroundColor: COLORS.bgGreen,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 4,
    marginBottom:20,
  },
});

export default SuccessModal;
