
import CustomText from '@/components/custom_text';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily} from '@/shared/constants/FontStyles';
import {memo, useState} from 'react';
import {StyleSheet, TextInput, TextInputProps, View} from 'react-native';

interface CustomWideTextInputProps {
    title?: string;
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    moreProps?: TextInputProps;
}

export const CustomWideTextInput = memo(
    ({
      title,
      placeholder,
      value,
      onChangeText,
      moreProps,
    }: CustomWideTextInputProps) => {
      return (
        <View style={styles.inputContainer}>
          {title && (
            <CustomText
            text ={title}
            
            />
          )}
          <TextInput
            style={[styles.input, moreProps?.multiline && styles.multilineInput]}
            placeholder={placeholder}
            placeholderTextColor='#444'
            value={value}
            onChangeText={onChangeText}
            selectionColor={COLORS.primary}
            allowFontScaling={false}
            multiline={moreProps?.multiline}
            textAlignVertical={moreProps?.multiline ? 'top' : 'center'}
            {...moreProps}
          />
        </View>
      );
    }
  );
  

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
    },
    label: {
      fontSize: 12,
      color: '#000000',
      marginBottom: 4,
      fontFamily: FontFamily.medium,
    },
    input: {
      fontFamily: FontFamily.medium,
      fontSize: 14,
      padding: 0,
    },
    multilineInput: {
      minHeight: 100, // 👈 để giống ô "Lý do"
    },
  });