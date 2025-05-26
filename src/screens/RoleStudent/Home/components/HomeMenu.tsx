import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import CustomText from '@/components/custom_text';
import { FontFamily } from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import ScaleButton from '@/components/scale_button';

interface MenuItem {
    label: string;
    icon: React.ElementType; 
}

interface HomeMenuProps {
    menuItems: MenuItem[]; 
}

const HomeMenu = ({ menuItems }: HomeMenuProps) => {
    return (
        <View style={styles.wrapper}>
            <View style={styles.menuRow}>
                {menuItems.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                        <ScaleButton key={idx}>
                            <View style={styles.menuItem}>
                                <View style={styles.iconWrapper}>
                                    <Icon width={48} height={48} />
                                </View>
                                <CustomText
                                    fontSize={14}
                                    fontFamily={FontFamily.bold}
                                    styles={styles.menuLabel}
                                >
                                    {item.label}
                                </CustomText>
                            </View>
                        </ScaleButton>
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
        paddingHorizontal: 14,
        marginTop: -10,
        zIndex: 2,
    },

    menuRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 4,
    },
    menuItem: {
        alignItems: 'center',
        gap: 4,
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
