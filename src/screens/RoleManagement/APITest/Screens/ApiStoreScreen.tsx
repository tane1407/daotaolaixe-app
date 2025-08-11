import React, {useEffect, useState} from 'react';
import {
  View,
  FlatList,
  Text,
  Button,
  ActivityIndicator,
  StyleSheet,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import ProductItem from '../components/productItem';

type Props = NativeStackScreenProps<RootStackParamList, 'Store'>;

interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
}

export default function StoreScreen({navigation}: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // CRUD state
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [title, setTitle] = useState('');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(
          data.map((item: any) => ({
            id: item.id,
            title: item.title,
            image: item.image, // Thêm dòng này
            price: item.price, // Thêm dòng này
          })),
        );
        setLoading(false);
      });
  }, []);

  // CREATE or UPDATE
  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Vui lòng nhập tên sản phẩm');
      return;
    }
    if (editingProduct) {
      // Update
      setProducts(
        products.map(p => (p.id === editingProduct.id ? {...p, title} : p)),
      );
    } else {
      // Create
      const newId = products.length
        ? Math.max(...products.map(p => p.id)) + 1
        : 1;
      setProducts([
        {
          id: newId,
          title,
          image: '',
          price: 0,
        },
        ...products,
      ]);
    }
    setModalVisible(false);
    setEditingProduct(null);
    setTitle('');
  };

  // DELETE
  const handleDelete = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // EDIT
  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setTitle(product.title);
    setModalVisible(true);
  };

  // ADD
  const handleAdd = () => {
    setEditingProduct(null);
    setTitle('');
    setModalVisible(true);
  };

  if (loading) return <ActivityIndicator style={{marginTop: 20}} />;

  return (
    <View style={styles.container}>
      <Button title="Thêm sản phẩm" onPress={handleAdd} />
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <ProductItem
            product={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      />
      <Button
        title="Xem Giỏ Hàng"
        onPress={() => navigation.navigate('Cart')}
      />

      {/* Modal Thêm/Sửa */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text>{editingProduct ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Tên sản phẩm"
              style={styles.input}
            />
            <Button title="Lưu" onPress={handleSave} />
            <Button title="Hủy" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 20},
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 8,
    width: '80%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginVertical: 12,
    padding: 8,
    borderRadius: 4,
  },
});
