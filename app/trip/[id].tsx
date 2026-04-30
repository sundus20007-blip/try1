import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { trips } from "@/src/data/trips";
import { addBooking } from "@/src/storage/bookings";

export default function TripDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const trip = trips.find((t) => t.id === id);

  if (!trip) {
    return (
      <View style={styles.center}>
        <Text>الرحلة غير موجودة</Text>
      </View>
    );
  }

  // 🔥 وظيفة الحجز
  const handleBooking = async () => {
    await addBooking({
      id: Date.now().toString(),
      tripId: trip.id,
      date: new Date().toISOString(),
      status: "pending",
    });

    Alert.alert("تم الحجز", "تم إضافة الرحلة إلى حجوزاتك");

    router.replace("/(tabs)/booking");
  };

  return (
    <View style={styles.container}>
      {/* الصورة */}
      <Image source={{ uri: trip.image }} style={styles.image} />

      {/* المحتوى */}
      <View style={styles.content}>
        <Text style={styles.title}>{trip.title}</Text>
        <Text style={styles.location}>{trip.location}</Text>

        <Text style={styles.price}>${trip.price}</Text>

        <Text style={styles.description}>{trip.description}</Text>

        {/* زر الحجز */}
        <TouchableOpacity style={styles.button} onPress={handleBooking}>
          <Text style={styles.buttonText}>احجز الآن</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  location: {
    color: "gray",
    marginTop: 4,
  },
  price: {
    fontSize: 20,
    color: "green",
    marginTop: 10,
    fontWeight: "bold",
  },
  description: {
    marginTop: 10,
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});