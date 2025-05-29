import {CalendarIcon} from '@/assets';
import {CustomTextInput} from '@/screens/Authentication/components/custom_txtInput';
import {format} from 'date-fns';
import {memo, useEffect, useRef, useState} from 'react';
import {Pressable, TextInput, View} from 'react-native';
import DatePicker from 'react-native-date-picker';

interface PickDateProps {
  value?: Date | null;
  onChooseItem?: (date: Date) => void;
}

export const PickDate = memo(
  ({value, onChooseItem = () => {}}: PickDateProps) => {
    const [open, setOpen] = useState(false);
    const refDatePicker = useRef<TextInput>(null);

    useEffect(() => {
      refDatePicker.current?.setNativeProps({
        text: value ? format(value, 'dd/MM/yyyy') : '',
      });
    }, []);

    return (
      <View>
        <Pressable onPress={() => setOpen(true)}>
          <CustomTextInput
            ref={refDatePicker}
            placeholder="Thời gian"
            iconRight={<CalendarIcon />}
            isSecurityMode={false}
            moreProps={{
              editable: false,
            }}
          />
        </Pressable>

        <DatePicker
          modal
          theme="light"
          mode="date"
          open={open}
          date={value ?? new Date()}
          onConfirm={date => {
            setOpen(false);
            onChooseItem(date);
            refDatePicker.current?.setNativeProps({
              text: format(date, 'dd/MM/yyyy'),
            });
          }}
          onCancel={() => {
            setOpen(false);
          }}
          title="Ngày"
          confirmText="Chọn"
          cancelText="Hủy"
          locale="vi"
        />
      </View>
    );
  },
);
