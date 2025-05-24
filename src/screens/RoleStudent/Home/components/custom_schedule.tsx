import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '../../../../components/custom_text';
import Spacer from '../../../../components/spacer';
import { FontFamily } from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import {
    TabHomeScheduleTimeIcon,
    TabHomeScheduleRoomIcon,
} from '@/assets';

interface ScheduleProps {
    title: string;
    description: string;
    time: string;
    room: string;
}

const CustomSchedule = ({ title, description, time, room }: ScheduleProps) => {
    return (
        <View style={styles.container}>
            <CustomText
                fontSize={16}
                fontFamily={FontFamily.bold}
                color={COLORS.txtBlack}
            >
                {title}
            </CustomText>

            <Spacer h={4} />

            <CustomText
                fontSize={14}
                fontFamily={FontFamily.regular}
                color={COLORS.txtBlack}
            >
                {description}
            </CustomText>

            <Spacer h={8} />

            <View style={styles.row}>
                <TabHomeScheduleTimeIcon width={14} height={14} />
                <Spacer w={6} />
                <CustomText fontSize={14} color={COLORS.txtBlack}>
                    {time}
                </CustomText>
            </View>

            <Spacer h={6} />

            <View style={styles.row}>
                <TabHomeScheduleRoomIcon width={14} height={14} />
                <Spacer w={6} />
                <CustomText fontSize={14} color={COLORS.txtBlack}>
                    {room}
                </CustomText>
            </View>
        </View>
    );
};
  

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFF5DC',
        padding: 12,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#FF9A00',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});

export default CustomSchedule;
