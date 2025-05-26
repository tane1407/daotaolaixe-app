import CustomText from '@/components/custom_text';
import ScaleButton from '@/components/scale_button';
import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const MyTabBarView = (props: BottomTabBarProps) => {
  const {state, descriptors, navigation} = props;
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, , {paddingBottom: 10 + insets.bottom}]}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label = options.title ? options.title : route.name;
        const icon = options.tabBarIcon;
        const focus = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!focus && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <View
            key={route.key}
            style={{
              flex: 1,
              borderColor: COLORS.primary,
              borderTopWidth: focus ? 1 : 0,
            }}>
            <ScaleButton onPress={onPress}>
              <View style={styles.btnTab}>
                {icon ? (
                  <View>
                    {icon({
                      focused: focus,
                      color: '',
                      size: 0,
                    })}
                  </View>
                ) : (
                  <></>
                )}

                <CustomText
                  text={label}
                  color={focus ? COLORS.primary : COLORS.txtBlack}
                  fontSize={FontSize.s11}
                  fontFamily={FontFamily.bold}
                  moreProp={{numberOfLines: 1}}
                  canScale={false}
                />
              </View>
            </ScaleButton>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    // Shadows for iOS
    shadowColor: COLORS.primary,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    // Shadows for Android
    elevation: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  btnTab: {alignItems: 'center', paddingTop: 10},
});

export default MyTabBarView;
