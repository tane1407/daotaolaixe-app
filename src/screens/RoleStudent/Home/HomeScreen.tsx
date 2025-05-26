import { View } from 'react-native';
import { CustomHeader } from '@/components/custom_header';
import { NotificationIcon } from '@/assets';
// import {COLORS} from '@/shared/constants/Colors';


export const HomeScreen = () => {
  return (
    <View style={{flex: 1}}>
      <CustomHeader
        title="Quá trình đào tạo"
        isShowBtnBack={false}
        iconRight = {<NotificationIcon/>}
        // iconRight={
        //   <View style={styles.iconContainer}>
        //     <NotificationIcon 
        //      />
        //   </View>
        // }
      />
    </View>
  );
};

// const styles = StyleSheet.create({
//   iconContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 12,
//     marginTop: 4,
//     width: 18,
//     height: 20,
//     top: 2,
//     left: 3.0,
//   },
// });
