import {CustomHeader} from '@/components/custom_header';
import {COLORS} from '@/shared/constants/Colors';
import {sampleData} from '@/shared/Student_QuestionDetail/fakeQnA';
import {FlatList, StyleSheet, View} from 'react-native';
import QandAItem from '../QandADetail/components/custom_QandA';
import Spacer from '@/components/spacer';
import { SpaceHorizontal } from '@/shared/constants/Another';
import { FloatingButton } from '@/components/floating_button';
import { TxtInputSearch } from '@/components/txtInput_search';
import ScaleButton from '@/components/scale_button';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { SCREEN_NAMES_STACK_STUDENT } from '@/shared/constants/ScreenNames';

export const QandAScreen = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  return (
    <View style={styles.container}>
      <CustomHeader title="Hỏi - Đáp" />
      <FlatList
        data={sampleData}
        keyExtractor={item => item.id}
        contentContainerStyle={{padding: SpaceHorizontal}}
        renderItem={({item}) => (
          <ScaleButton onPress={() => navigation.navigate(SCREEN_NAMES_STACK_STUDENT.QandADetail)}>
          <View style={styles.viewWrapItem}>
            <QandAItem item={item} />
          </View>
          </ScaleButton>
        )}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => <TxtInputSearch  />}
        ItemSeparatorComponent={() => <Spacer h={10} />}
      />

      <FloatingButton />
    </View>
  );
};

const styles = StyleSheet.create({
    container: {flex: 1, backgroundColor: COLORS.bgr},
    viewWrapItem: {backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, padding: SpaceHorizontal, borderRadius: 8}
})
