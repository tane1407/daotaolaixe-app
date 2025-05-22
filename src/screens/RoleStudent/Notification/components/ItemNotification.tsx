import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '../../../../components/custom_text';
import { imgs, NotificationIcon } from '../../../../assets';

interface ItemNotificationProps {
  title: string;
  content: string;
  time: string;
}

export const ItemNotification = ({
  title,
  content,
  time,
}: ItemNotificationProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.leftIcon}>
        <NotificationIcon/>
      </View>
      <View style={styles.rightContent}>
        <CustomText>
            {title}
        </CustomText>
        <CustomText numberOfLines={2}>{content}</CustomText>
        <CustomText>{time}</CustomText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F1',
  },
  header: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  backButton: {
    position: 'absolute',
    height: 24,
    width: 24,
    left: 16,
    top: 42,
    zIndex: 10,
  },
  backImg: {
    width: 24,
    height: 24,
  },

  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginTop: 5,
    marginBottom: 5,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 4,
    elevation: 2,
  },

  leftIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFE5E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 4,
  },

  notificationIcon: {
    width: 20,
    height: 20,
  },

  rightContent: {
    flex: 1,
  },

  notificationTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },

  notificationContent: {
    fontSize: 15,
    color: '#555',
    marginBottom: 6,
  },

  notificationTime: {
    fontSize: 12,
    color: '#999',
  },

  notification: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metaText: {
    fontSize: 13,
    color: '#666',
  },
  metaIcon: {
    width: 14,
    height: 14,
    marginRight: 4,
  },
});