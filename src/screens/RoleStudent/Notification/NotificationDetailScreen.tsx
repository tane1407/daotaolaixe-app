import {CustomHeader} from '@/components/custom_header';
import CustomText from '@/components/custom_text';
import {SpaceHorizontal} from '@/shared/constants/Another';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {useRoute} from '@react-navigation/native';
import React from 'react';
import {SafeAreaView, StyleSheet, View} from 'react-native';

export const NotificationDetailScreen = () => {
  const route = useRoute();
  const {notification} = route.params as {
    notification: {
      title: string;
      content: string;
      time: string;
    };
  };
  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="Thông báo" />
      <View style={styles.layout}>
        <View style={styles.title}>
          <CustomText
            fontFamily={FontFamily.bold}
            fontSize={FontSize.s18}
            text={notification.title}
          />
          <CustomText
            fontSize={FontSize.s14}
            color={COLORS.txtGray}
             text={notification.time}
          />
        </View>
        <View>
          <CustomText styles={{}} fontSize={FontSize.s16}>
            {notification.content}{' '}
          </CustomText>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default NotificationDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  title: {
    gap: 8,
  },
  layout: {
    gap: 16,
    padding: 16,
  },
  content: {
    paddingHorizontal: SpaceHorizontal,
    paddingVertical: 12,
  },
});
//NotificationDetail

