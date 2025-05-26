import React from 'react';
import {
    StyleSheet,
    View,
} from 'react-native';
import { moderateVertical } from '@/utils/responsive';
import { COLORS } from '@/shared/constants/Colors';
import { CustomHeader } from '@/components/custom_header';
import { SpaceHorizontal } from '@/shared/constants/Another';
import Spacer from '@/components/spacer';
import { CustomTextInput } from '@/screens/Authentication/components/custom_txtInput';
import { CustomButton } from '@/components/custom_btn';
import CalendarIcon from '@/assets/svg/calendar.svg';
import { CustomWideTextInput } from './components/custom_wide_txt_input';
import { SafeAreaView } from 'react-native-safe-area-context';

export const AbsentNotificationScreen = () => {
    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <CustomHeader
                title="Thông Báo Vắng"
                isShowBtnBack={false}
                stylesHeader={{ height: moderateVertical(100) }}
            />
            <Spacer h={moderateVertical(15)} />
            <View style={styles.Content}>
                <View>
                    <CustomTextInput
                        placeholder="Thời gian"
                        iconRight={<CalendarIcon />}
                        isSecurityMode={false}

                    />

                    <Spacer h={moderateVertical(15)} />

                    <CustomWideTextInput
                        title="Lý do *"
                        placeholder="Nhập lý do..."
                        moreProps={{
                            multiline: true,
                            numberOfLines: 7,
                            textAlignVertical: 'top', // Đảm bảo placeholder ở trên cùng cho multiline trên Android
                        }}
                    />
                </View>

                <View>
                    <CustomButton
                        title="Gửi"
                        onPress={() => { }}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    Content: {
        flexGrow: 1, 
        justifyContent: 'space-between',
        paddingHorizontal: SpaceHorizontal,
    },
});
