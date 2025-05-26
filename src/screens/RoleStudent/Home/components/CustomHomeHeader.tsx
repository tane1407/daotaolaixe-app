import React, { memo, ReactNode } from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomText from '@/components/custom_text';
import { FontFamily, FontSize } from '@/shared/constants/FontStyles';
import { SpaceHorizontal } from '@/shared/constants/Another';
import { BackIcon, TabnotificationIcon } from '@/assets';
import { moderateHorizontal, scaleVertical } from '@/utils/responsive';
import ScaleButton from '@/components/scale_button';
import { Expand } from '@/components/expand';

// Import the local images from imgs
import { imgs } from '@/assets';

interface HeaderProp {
    avatarUrl: any; // Avatar image (local image using require())
    name: string;
    date: string;
    notificationCount: number;
    isShowBtnBack?: boolean;
    iconRight?: ReactNode;
}

export const CustomHomeHeader = ({
    avatarUrl = imgs.avatar, // Use default avatar from imgs if not passed
    name,
    date,
    notificationCount,
    isShowBtnBack = true,
}: HeaderProp) => {
    const insets = useSafeAreaInsets();

    return (
        <View>
            <ImageBackground resizeMode="cover" source={imgs.bgrHeader}>
                <View
                    style={[
                        styles.container,
                        { paddingTop: insets.top + scaleVertical(20) },
                    ]}
                >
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
                            <CustomText
                                text={name}
                                fontSize={18}
                                fontFamily={FontFamily.bold}
                                color="white"
                            />
                            <CustomText
                                text={date}
                                fontSize={12}
                                color="white"
                            />
                        </View>
                    </View>

                    {/* Notification Icon */}
                    <Expand>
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
        paddingBottom: scaleVertical(30),
        paddingHorizontal: SpaceHorizontal,
    },
    userInfoContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        flex: 40,
    },
    avatar: {
        marginRight: scaleVertical(10),
    },
    textContainer: {
        flexDirection: 'column',
    },
    notificationContainer: {
        position: 'relative',
        marginRight: scaleVertical(20),
        alignItems: 'flex-end',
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

export default memo(CustomHomeHeader);
