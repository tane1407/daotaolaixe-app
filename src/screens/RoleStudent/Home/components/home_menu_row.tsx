import React from 'react';
import {View, StyleSheet} from 'react-native';
import CustomText from '@/components/custom_text';
import {FontFamily, FontSize} from '@/shared/constants/FontStyles';
import {COLORS} from '@/shared/constants/Colors';
import ScaleButton from '@/components/scale_button';
import {Expand} from '@/components/expand';
import { NavigationProp, useNavigation } from '@react-navigation/native';

interface MenuItem {
  label: string;
  icon: React.ElementType;
  screenName: string; 
}

interface HomeMenuProps {
  menuItems: MenuItem[];
}

const HomeMenuRow = ({menuItems}: HomeMenuProps) => {
  const navigation = useNavigation<NavigationProp<any>>();
  return (
    <View style={styles.wrapper}>
      <View style={styles.menuRow}>
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Expand>
              <ScaleButton onPress={() => navigation.navigate(item.screenName)} key={idx}>
                <View style={styles.menuItem}>
                  <View style={styles.iconWrapper}>
                    <Icon size={50} />
                  </View>

                  <CustomText
                    fontSize={FontSize.s14}
                    fontFamily={FontFamily.bold}
                    styles={styles.menuLabel}>
                    {item.label}
                  </CustomText>
                </View>
              </ScaleButton>
            </Expand>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingVertical: 16,
    marginTop: -10,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  menuRow: {
    flexDirection: 'row',
    gap: 4,
  },
  menuItem: {
    alignItems: 'center',
    gap: 4,
  },
  iconWrapper: {
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuLabel: {
    textAlign: 'center',
  },
});

export default HomeMenuRow;
