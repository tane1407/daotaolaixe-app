import React, {useState} from 'react';
import {View, Text, FlatList, Button} from 'react-native';

export default function CartScreen() {
  const [cart, setCart] = useState([
    {id: 1, title: 'Áo sơ mi'},
    {id: 2, title: 'Quần jean'},
  ]);

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <View style={{flex: 1, padding: 16}}>
      <Text style={{fontSize: 20, fontWeight: 'bold', marginBottom: 12}}>
        Giỏ hàng
      </Text>
      <FlatList
        data={cart}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View
            style={{
              borderBottomWidth: 1,
              paddingVertical: 10,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text>{item.title}</Text>
            <Button title="Xóa" onPress={() => removeItem(item.id)} />
          </View>
        )}
      />
    </View>
  );
}
