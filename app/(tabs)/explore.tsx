import { View, Text, StyleSheet, TextInput, FlatList } from 'react-native';
import { useState } from 'react';

const tripsData = [
  { id: '1', title: 'رحلة إلى أربيل', location: 'أربيل', price: '25$' },
  { id: '2', title: 'رحلة إلى بغداد', location: 'بغداد', price: '15$' },
  { id: '3', title: 'رحلة إلى البصرة', location: 'البصرة', price: '30$' },
  { id: '4', title: 'رحلة إلى دهوك', location: 'دهوك', price: '20$' },
];

export default function Explore() {
  const [search, setSearch] = useState('');

  const filteredTrips = tripsData.filter((trip) =>
    trip.title.includes(search) || trip.location.includes(search)
  );

  return (
    <View style={styles.container}>
      
      <Text style={styles.header}>🔍 استكشاف الرحلات</Text>

      <TextInput
        placeholder="ابحث عن رحلة..."
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      <FlatList
        data={filteredTrips}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.location}>📍 {item.location}</Text>
            <Text style={styles.price}>💰 {item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },

  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  location: {
    marginTop: 5,
    color: '#555',
  },

  price: {
    marginTop: 5,
    color: 'green',
    fontWeight: 'bold',
  },
});