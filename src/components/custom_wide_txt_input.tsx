import CustomText from '@/components/custom_text';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {moderateVertical, normalize} from '@/utils/responsive';
import {forwardRef} from 'react';
import {StyleSheet, TextInput, TextInputProps, View} from 'react-native';

interface CustomWideTextInputProps {
  title?: string;
  placeholder?: string;
  moreProps?: TextInputProps;
}

export const CustomWideTextInput = forwardRef<
  TextInput,
  CustomWideTextInputProps
>(({title, placeholder, moreProps}: CustomWideTextInputProps, ref) => {
  return (
    <View style={styles.inputContainer}>
      {title && (
        <CustomText
          text={title}
          fontSize={FontSize.s12}
          color={COLORS.txtGray}
        />
      )}
      <TextInput
        ref={ref}
        style={[styles.input, styles.multilineInput]}
        placeholder={placeholder}
        onChangeText={text => {
          if (typeof ref !== 'function' && ref?.current) {
            ref.current.setNativeProps({text: text.trim()});
          }
        }}
        placeholderTextColor={COLORS.txtBlack}
        selectionColor={COLORS.primary}
        allowFontScaling={false}
        textAlignVertical="top"
        multiline={true}
        {...moreProps}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  inputContainer: {
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderColor: COLORS.yellowBorder,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 4,
    marginBottom: 10,
    color: COLORS.txtBlack,
    fontFamily: FontFamily.regular,
  },
  input: {
    fontFamily: FontFamily.medium,
    fontSize: normalize(FontSize.s16),
    padding: 0,
    color: COLORS.txtBlack,
  },
  multilineInput: {
    height: moderateVertical(250),
  },
});
