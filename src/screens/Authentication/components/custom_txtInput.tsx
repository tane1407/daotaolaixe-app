import {EyeIcon, EyeOffIcon} from '@/assets';
import ScaleButton from '@/components/scale_button';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily} from '@/shared/constants/FontStyles';
import {forwardRef, useState} from 'react';
import {StyleSheet, TextInput, TextInputProps, View} from 'react-native';

interface CustomTextInputProps {
  iconRight?: React.ReactNode;
  iconLeft?: React.ReactNode;
  placeholder?: string;
  isSecurityMode?: boolean;
  moreProps?: TextInputProps;
}

export const CustomTextInput = forwardRef<TextInput, CustomTextInputProps>(
  (
    {
      iconRight,
      iconLeft,
      placeholder,
      isSecurityMode = false,
      moreProps,
    }: CustomTextInputProps,
    ref,
  ) => {
    const [isSecure, setIsSecure] = useState(isSecurityMode);

    return (
      <View style={styles.inputContainer}>
        {iconLeft}
        <TextInput
          ref={ref}
          style={styles.input}
          placeholder={placeholder}
          selectionColor={COLORS.primary}
          allowFontScaling={false}
          onChangeText={text => {
            if (typeof ref !== 'function' && ref?.current) {
              ref.current.setNativeProps({text: text.trim()});
            }
          }}
          {...moreProps}
        />
        {iconRight}
        {isSecurityMode && isSecure ? (
          <ScaleButton onPress={() => setIsSecure(!isSecure)}>
            <EyeIcon />
          </ScaleButton>
        ) : isSecurityMode && !isSecure ? (
          <ScaleButton onPress={() => setIsSecure(!isSecure)}>
            <EyeOffIcon />
          </ScaleButton>
        ) : (
          <></>
        )}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  inputContainer: {
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderColor: COLORS.yellowBorder,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  input: {flex: 1, fontFamily: FontFamily.medium, paddingLeft: 10},
});
