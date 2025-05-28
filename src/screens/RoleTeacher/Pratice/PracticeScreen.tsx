import React, {useState} from 'react';
import {FlatList, View, StyleSheet} from 'react-native';
import {CustomHeader} from '@/components/custom_header';
import {ItemPractice} from './components/ItemPractice';
import Spacer from '@/components/spacer';
import {SpaceHorizontal} from '@/shared/constants/Another';
import ConfirmButton from './components/ConfirmButton';
import SuccessModal from './components/SuccessComfirm'; // Import đúng đường dẫn


const practices = [
  {
    id: 1,
    name: 'Trần Văn Thành',
    time: '18:00 - 21/4/2025',
    course: '46001K112B001',
    license: 'B1',
    plate: '75A-312.14',
  },
  {
    id: 2,
    name: 'Nguyễn Văn Bình',
    time: '18:00 - 21/4/2025',
    course: '46001K112B001',
    license: 'B1',
    plate: '75A-312.14',
  },
  {
    id: 3,
    name: 'Lê Quốc Huy',
    time: '18:00 - 21/4/2025',
    course: '46001K112B001',
    license: 'B1',
    plate: '75A-312.14',
  },
  {
    id: 4,
    name: 'Bùi Thanh Duy',
    time: '18:00 - 21/4/2025',
    course: '46001K112B001',
    license: 'B1',
    plate: '75A-312.14',
  },
  {
    id: 5,
    name: 'Bùi Thanh Duy',
    time: '18:00 - 21/4/2025',
    course: '46001K112B001',
    license: 'B1',
    plate: '75A-312.14',
  },
];
export const PracticeScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const handleConfirm = () => {
    // Xử lý logic xác nhận ở đây (gọi API nếu cần)
    // Hiển thị modal
    setModalVisible(true);

    // Ẩn modal sau 2–3 giây (tuỳ ý)
    setTimeout(() => setModalVisible(false), 2000);
  };
  return (
    <View style={styles.container}>
      <CustomHeader title="Xác nhận đăng ký thực hành" />
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.layout}
        data={practices}
        keyExtractor={item => item.id.toString()}
        ItemSeparatorComponent={() => <Spacer h={8} />}
        renderItem={({item}) => (
          <ItemPractice
            name={item.name}
            time={item.time}
            course={item.course}
            license={item.license}
            plate={item.plate}
          />
        )}
      />
            <ConfirmButton onPress={handleConfirm} />

      <SuccessModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View>
  );
};

export default PracticeScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F1',
  },
  layout: {
    paddingHorizontal: SpaceHorizontal,
    paddingVertical: 12,
  },
});
