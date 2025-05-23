import {StyleSheet, View} from 'react-native';
import Spacer from './spacer';
import CustomText from './custom_text';
import {FontFamily} from '@/shared/constants/FontStyles';
import {SpaceHorizontal} from '@/shared/constants/Another';
import {COLORS} from '@/shared/constants/Colors';
import React, {ReactNode} from 'react';

interface EmptyProps {
  icon?: ReactNode;
  title: string;
}

export const Empty = ({icon, title}: EmptyProps) => {
  return (
    <View style={styles.container}>
      {icon }
      <Spacer h={10} />
      <CustomText
        text={title}
        fontFamily={FontFamily.bold}
        styles={{textAlign: 'center'}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SpaceHorizontal,
  },
  btnRetry: {
    paddingHorizontal: 30,
    backgroundColor: COLORS.transparent,
    marginTop: 10,
  },
});
