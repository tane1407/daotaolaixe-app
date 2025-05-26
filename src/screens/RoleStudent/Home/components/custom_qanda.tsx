import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '@/components/custom_text';
import Spacer from '@/components/spacer';
import { FontFamily } from '@/shared/constants/FontStyles';
import { COLORS } from '@/shared/constants/Colors';
import { TabHomeQADateIcon, TabHomeQAMemIcon } from '@/assets';

// Định nghĩa các props sẽ nhận vào
interface Props {
    sectionTitle: string;  // Tiêu đề của nhóm câu hỏi
    questions: { question: string, user: string, date: string }[]; // Danh sách các câu hỏi
}

const CustomQnA = ({ sectionTitle, questions }: Props) => {
    return (
        <View style={styles.container}>
            {/* Tiêu đề phần "Hỏi - Đáp" */}
            <CustomText
                fontSize={18}
                fontFamily={FontFamily.bold}
                color={COLORS.brown}
            >
                {sectionTitle} {/* Tiêu đề của danh sách câu hỏi */}
            </CustomText>

            <Spacer h={10} />

            {/* Danh sách các câu hỏi */}
            {questions.map((item, index) => (
                <View key={index} style={styles.questionItem}>
                    {/* Question Content */}
                    <CustomText
                        fontSize={16}
                        fontFamily={FontFamily.regular}
                        color={COLORS.txtBlack}
                    >
                        {item.question}
                    </CustomText>

                    <Spacer h={8} />

                    {/* User and Date */}
                    <View style={styles.metaRow}>
                        <TabHomeQAMemIcon width={16} height={16} />
                        <Spacer w={4} />
                        <CustomText
                            fontSize={14}
                            fontFamily={FontFamily.regular}
                            color={COLORS.lightBlack}
                        >
                            {item.user}
                        </CustomText>
                        <View style={styles.dot} />
                        <Spacer w={12} />

                        <TabHomeQADateIcon width={16} height={16} />
                        <Spacer w={4} />
                        <CustomText
                            fontSize={14}
                            fontFamily={FontFamily.regular}
                            color={COLORS.lightBlack}
                        >
                            {item.date}
                        </CustomText>
                    </View>

                    <Spacer h={6} />

                    {/* Xem trả lời link */}
                    <CustomText
                        fontSize={16}
                        fontFamily={FontFamily.bold}
                        color={COLORS.blue}
                    >
                        Xem trả lời →
                    </CustomText>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 12,
    },
    questionItem: {
        paddingVertical: 12,
        backgroundColor: COLORS.white,
        paddingHorizontal: 16,
        borderRadius: 8,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 5,
        backgroundColor: COLORS.bgrPrimary,
        marginLeft: 8
    },
});

export default CustomQnA;
