import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import CustomText from '@/components/custom_text';
import { FontFamily } from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import {
    TabSurveyIcon,
    TabHomeQandAIcon,
    TabHomeAbsenceIcon,
    TabHomeMapIcon,
} from '@/assets';

const menuItems = [
    { label: 'Hỏi - Đáp', icon: TabHomeQandAIcon },
    { label: 'Thông báo vắng', icon: TabHomeAbsenceIcon },
    { label: 'Khảo sát', icon: TabSurveyIcon },
    { label: 'Bản đồ vị trí xe', icon: TabHomeMapIcon },
];

const HomeMenu = () => {
    return (
        <View style={styles.wrapper}>
            <View style={styles.menuRow}>
                {menuItems.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                        <TouchableOpacity style={styles.menuItem} key={idx} activeOpacity={0.7}>
                            <View style={styles.iconWrapper}>
                                <Icon width={48} height={48} />
                            </View>
                            <CustomText
                                fontSize={12}
                                fontFamily={FontFamily.bold}
                                styles={styles.menuLabel}
                            >
                                {item.label}
                            </CustomText>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        borderBottomWidth: 1,
        borderBottomColor: '#FCECCC',
        marginTop: 10, // 👈 tạo hiệu ứng "nổi lên" dính vào header
        zIndex: 10,
      },
      
    menuRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    menuItem: {
        alignItems: 'center',
        flex: 1,
        gap: 8,
    },
    iconWrapper: {
        width: 56,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuLabel: {
        textAlign: 'center',
    },
});

export default HomeMenu;
