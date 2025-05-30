import React from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import CustomText from '@/components/custom_text';
import {NotificationIcon} from '@/assets';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';

interface ItemNotificationProps {
  title: string;
  content: string;
  time: string;
  onPress: () => void; //change
}

export const ItemNotification = ({
  title,
  content,
  time,
  onPress,
}: ItemNotificationProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        <View style={styles.icon}>
          <NotificationIcon width={20} height={20} />
        </View>
        <View style={styles.content}>
          <CustomText fontFamily={FontFamily.bold} fontSize={FontSize.s16}>
            {title}
          </CustomText>
          <CustomText fontSize={FontSize.s16} moreProp={{numberOfLines: 2}}>
            {content}
          </CustomText>
          <CustomText color={COLORS.txtGray} fontSize={FontSize.s14}>
            {time}
          </CustomText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgr,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.bgr,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  icon: {
    width: 40,
    height: 40,
    borderRadius: 300,
    backgroundColor: '#FFF0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 4,
    color: '#FA6666',
  },

  content: {
    fontWeight: 'bold',
    flexShrink: 1,
    gap: 4,
  },
});
//changeItem
