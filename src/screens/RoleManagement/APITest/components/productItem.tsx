import {COLORS} from '@/shared/constants/Colors';
import React from 'react';
import {View, Text, Image, StyleSheet, Button} from 'react-native';

interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
}

interface Props {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

export default function ProductItem({product, onEdit, onDelete}: Props) {
  return (
    <View style={styles.item}>
      <Image source={{uri: product.image}} style={styles.image} />
      <View style={{flex: 1}}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>${product.price}</Text>
      </View>
      <View style={styles.buttonGroup}>
        <Button
          title="Sửa"
          color={COLORS.blue}
          onPress={() => onEdit(product)}
        />
        <View style={{height: 8}} />
        <Button
          title="Xóa"
          color={COLORS.red}
          onPress={() => onDelete(product.id)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    marginVertical: 8,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
    resizeMode: 'contain',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  price: {
    color: '#888',
    marginTop: 4,
  },
  buttonGroup: {
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 70,
  },
});
