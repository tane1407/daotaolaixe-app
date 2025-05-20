import {CheckBox} from '@/components/checkbox';
import {useAppDispatch, useAppSelector} from '@/hooks/useRedux';
import {ArrayRole, roleSlice} from '@/redux/slices/role_slice';
import {View} from 'react-native';

export const ChooseRole = () => {
  const {role} = useAppSelector(state => state.role);
  const {onChangeRole} = roleSlice.actions;
  const dispatch = useAppDispatch();

  return (
    <View>
      {ArrayRole.map(item => (
        <CheckBox
          isSelected={item.value == role?.value}
          text={item.label}
          onPress={() => dispatch(onChangeRole(item))}
        />
      ))}
    </View>
  );
};
