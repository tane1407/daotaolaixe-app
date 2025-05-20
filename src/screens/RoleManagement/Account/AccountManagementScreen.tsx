import CustomText from '@/components/custom_text';
import React from 'react';
import {View, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

export const AccountManagementScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <CustomText>Tài khoản</CustomText>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
