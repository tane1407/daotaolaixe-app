import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '@/components/custom_text';
import { FontFamily } from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import { TabHomeAvatarIcon } from '@/assets';

const CustomHeaderInfoUser = () => {
    return (
        <View style={styles.container}>
            <TabHomeAvatarIcon width={40} height={40} style={styles.avatar} />
            <View>
                <CustomText fontSize={14} fontFamily={FontFamily.medium} color={COLORS.white}>
                    Chào Thành
                </CustomText>
                <CustomText fontSize={12} fontFamily={FontFamily.regular} color={COLORS.white}>
                    Thứ hai, ngày 21/04/2025
                </CustomText>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 16,
        marginTop: -40,
        
    },
    avatar: {
        borderRadius: 20,
    },
});

export default CustomHeaderInfoUser;