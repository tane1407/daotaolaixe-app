import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '../../../../components/custom_text';
import Spacer from '../../../../components/spacer';
import { FontFamily } from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import { TabHomeQADateIcon, TabHomeQAMemIcon } from '@/assets';

interface Props {
    question: string;
    user: string;
    date: string;
}

const CustomQnA = ({ question, user, date }: Props) => {
    return (
        <View style={styles.container}>
            <CustomText
                fontSize={14}
                fontFamily={FontFamily.regular}
                color={COLORS.txtBlack}
            >
                {question}
            </CustomText>

            <Spacer h={8} />

            <View style={styles.metaRow}>
                <TabHomeQAMemIcon width={16} height={16} />
                <Spacer w={4} />
                <CustomText
                    fontSize={13}
                    fontFamily={FontFamily.regular}
                    color={COLORS.txtBlack}
                >
                    {user}
                </CustomText>

                <Spacer w={12} />

                <TabHomeQADateIcon width={16} height={16} />
                <Spacer w={4} />
                <CustomText
                    fontSize={13}
                    fontFamily={FontFamily.regular}
                    color={COLORS.txtBlack}
                >
                    {date}
                </CustomText>
            </View>

            <Spacer h={6} />

            <CustomText
                fontSize={14}
                fontFamily={FontFamily.medium}
                color={COLORS.blue}
            >
                Xem trả lời →
            </CustomText>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 12,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});

export default CustomQnA;
