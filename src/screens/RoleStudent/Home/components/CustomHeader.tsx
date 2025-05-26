import React, { memo, ReactNode } from 'react';
import { View, Image, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomText from '@/components/custom_text';
import { FontFamily, FontSize } from '@/shared/constants/FontStyles';
import { SpaceHorizontal } from '@/shared/constants/Another';
import { BackIcon, TabnotificationIcon } from '@/assets';
import { moderateHorizontal, scaleVertical } from '@/utils/responsive';
import ScaleButton from '@/components/scale_button';
import { Expand } from '@/components/expand';

interface HeaderProp {
    avatarUrl: any; // Avatar image (local image using require())
    name: string;
    date: string;
    notificationCount: number;
    isShowBtnBack?: boolean;
    iconRight?: ReactNode;
}

export const CustomHeader = ({
    avatarUrl,
    name,
    date,
    notificationCount,
    iconRight,
    isShowBtnBack = true,
}: HeaderProp) => {
    const insets = useSafeAreaInsets();

    return (
        <View>
            <ImageBackground resizeMode="cover" source={require('@/assets/img/bgr_header.png')}>
                <View
                    style={[
                        styles.container,
                        { paddingTop: insets.top + scaleVertical(20) },
                    ]}
                >
                    {/* Back button */}
                    <Expand>
                        {isShowBtnBack && (
                            <ScaleButton onPress={() => { }}>
                                <BackIcon size={18} />
                            </ScaleButton>
                        )}
                    </Expand>

                    {/* Avatar, Name, and Date */}
                    <View style={styles.userInfoContainer}>
                        {/* Avatar */}
                        <Image source={avatarUrl} style={styles.avatar} />
                        <View style={styles.textContainer}>
                            {/* Name */}
                            <CustomText
                                text={name}
                                fontSize={FontSize.s16}
                                fontFamily={FontFamily.bold}
                                color="white"
                            />
                            {/* Date */}
                            <CustomText
                                text={date}
                                fontSize={FontSize.s12}
                                fontFamily={FontFamily.regular}
                                color="white"
                            />
                        </View>
                    </View>

                    {/* Notification Icon */}
                    <Expand>
                        {iconRight && iconRight}
                        <TouchableOpacity style={styles.notificationContainer}>
                            <TabnotificationIcon size={24} />
                            {notificationCount > 0 && (
                                <View style={styles.notificationBadge}>
                                    <CustomText styles={styles.notificationCount}>
                                        {notificationCount}
                                    </CustomText>
                                </View>
                            )}
                        </TouchableOpacity>
                    </Expand>
                </View>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingBottom: scaleVertical(16),
        paddingHorizontal: SpaceHorizontal,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    userInfoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: scaleVertical(10),
    },
    textContainer: {
        flexDirection: 'column',
    },
    notificationContainer: {
        position: 'relative',
        marginLeft: scaleVertical(10),
    },
    notificationBadge: {
        position: 'absolute',
        top: -5,
        right: -5,
        backgroundColor: 'red',
        width: 16,
        height: 16,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    notificationCount: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
});

export default memo(CustomHeader);
