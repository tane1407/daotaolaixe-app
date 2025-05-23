import {COLORS} from '@/shared/constants/Colors';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {
  moderateHorizontal,
  moderateVertical,
  normalize,
} from '@/utils/responsive';
import React, {memo, ReactElement, useCallback, useMemo} from 'react';
import {useRef, useState} from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

interface SlideTabViewType {
  Tabs: Array<string>;
  children: ReactElement[];
  isTypeWidthDivideEqually?: boolean;
  disableScroll?: boolean;
  childrenOnHeader?: ReactElement;
  stylesContainerTabs?: ViewStyle;
}

const REDUCE_WIDTH_TAB = moderateHorizontal(0); // Giảm chiều rộng của tab

export const SlideTabView = memo(
  ({
    Tabs,
    children,
    childrenOnHeader,
    isTypeWidthDivideEqually = true,
  }: SlideTabViewType) => {
    const scrollViewChildrenRef = useRef<FlatList>(null);
    const itemRefs = useRef<View[]>([]);

    const deviceWidth = useWindowDimensions().width;
    const tabIndex = useSharedValue(0);
    const scrollX = useSharedValue(0);
    const pageWidth = useMemo(() => deviceWidth, [deviceWidth]);

    const [containerTabWidth, setContainerTabWidth] = useState(0);
    const [tabWidth, setTabWidth] = useState(0);

    const contentOffsetX = useMemo(() => {
      if (Tabs.length === 0 || containerTabWidth === 0) {
        return Array(Tabs.length).fill(0);
      }

      return Array(Tabs.length)
        .fill(REDUCE_WIDTH_TAB)
        .map((_, i) => i * tabWidth + REDUCE_WIDTH_TAB);
    }, [containerTabWidth]);

    const renderItem = useCallback(
      ({item}: any) => <View style={{width: pageWidth}}>{item}</View>,
      [Tabs],
    );

    // Điều chỉnh animation style cho indicator
    const indicatorStyle = useAnimatedStyle(() => {
      // Điều chỉnh tham số animation cho mượt hơn
      return {
        transform: [
          {
            translateX: withSpring(contentOffsetX[tabIndex.value], {
              damping: 15,
              stiffness: 80,
              mass: 0.5,
            }),
          },
        ],
      };
    });

    // Tối ưu scroll handler
    const scrollHandler = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      // Gán trực tiếp giá trị scroll không qua xử lý
      scrollX.value = event.nativeEvent.contentOffset.x;

      // Tính toán tab index hiện tại
      const index = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
      if (index !== tabIndex.value) {
        tabIndex.value = index;
      }
    };

    const AnimatedText = ({item, index}: {item: string; index: number}) => {
      // Tối ưu animation style của text
      const animatedTabStyle = useAnimatedStyle(() => {
        const color = interpolateColor(
          scrollX.value / pageWidth,
          [index - 0.5, index, index + 0.5], // Điều chỉnh input range cho chuyển màu mượt hơn
          [COLORS.txtBlack, COLORS.primary, COLORS.txtBlack],
        );
        return {
          color,
        };
      });

      return (
        <TouchableOpacity
          key={index}
          ref={el => {
            if (el) {
              itemRefs.current[index] = el;
            }
          }}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
          onPress={() => {
            scrollViewChildrenRef?.current?.scrollToIndex({
              index: index,
              animated: true,
            });
          }}
          activeOpacity={0.8}
          style={[
            styles.tab,
            isTypeWidthDivideEqually && styles.tabTypeWidthDivideEqually,
          ]}>
          <Animated.Text
            style={[
              animatedTabStyle,
              {
                textAlign: 'center',
                fontFamily: FontFamily.bold,
              },
            ]}>
            {item}
          </Animated.Text>
        </TouchableOpacity>
      );
    };

    return (
      <View style={{flex: 1}}>
        <View>
          <View
            onLayout={event => {
              const {width} = event.nativeEvent.layout;

              if (Tabs.length > 0) {
                setTabWidth(width / Tabs.length - REDUCE_WIDTH_TAB);
              }
              setContainerTabWidth(width);
            }}>
            <View style={[styles.bgrTab]}>
              {Tabs.map((item, index) => (
                <AnimatedText key={`tab_${index}`} item={item} index={index} />
              ))}
            </View>

            {/* Chỉ hiển thị indicator khi có đủ dữ liệu */}
            {contentOffsetX.length > 0 && (
              <Animated.View
                style={[styles.indicator, indicatorStyle, {width: tabWidth}]}
              />
            )}
          </View>

          {childrenOnHeader}
        </View>

        <FlatList
          ref={scrollViewChildrenRef}
          horizontal
          pagingEnabled
          overScrollMode={'never'}
          showsHorizontalScrollIndicator={false}
          onScroll={scrollHandler}
          scrollEventThrottle={8}
          keyExtractor={(_, index) => `tab_${index}`}
          data={children}
          renderItem={renderItem}
          getItemLayout={(data, index) => ({
            length: pageWidth,
            offset: pageWidth * index,
            index,
          })}
          initialNumToRender={1}
          removeClippedSubviews={Platform.OS === 'android'}
        />
      </View>
    );
  },
);

// Styles không thay đổi
const styles = StyleSheet.create({
  bgrTab: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 6,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 6
  },
  bgrTabTypeWidthDivideEqually: {
    justifyContent: 'space-around',
  },
  indicator: {
    position: 'absolute',
    zIndex: 0,
    bottom: 0,
    height: 2,
    backgroundColor: COLORS.primary,
    borderRadius: 6,
  },
  tab: {
    paddingVertical: 8,
    justifyContent: 'center',
    zIndex: 1,
  },
  tabTypeWidthDivideEqually: {
    flex: 1,
    alignItems: 'center',
  },
});

export default memo(SlideTabView);
