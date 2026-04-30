import { View, Text, FlatList } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getBookings } from "@/src/storage/bookings";
import { Booking } from "@/src/types";

export default function BookingScreen() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        console.log("📦 Loading bookings...");

        // 1. من الدالة
        const data = await getBookings();
        console.log("📥 getBookings result:", data);

        // 2. من AsyncStorage مباشرة (للتأكد)
        const raw = await AsyncStorage.getItem("bookings");
        console.log("💾 Raw storage:", raw);

        setBookings(data || []);
      } catch (error) {
        console.log("❌ Error loading bookings:", error);
      }
    };

    load();
  }, []);

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        حجوزاتي
      </Text>

      {bookings.length === 0 ? (
        <Text style={{ marginTop: 20, color: "red" }}>
          لا توجد حجوزات حالياً
        </Text>
      ) : null}

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 10,
              marginTop: 10,
              backgroundColor: "#eee",
            }}
          >
            <Text>🆔 Trip ID: {item.tripId}</Text>
            <Text>📌 Status: {item.status}</Text>
            <Text>📅 Date: {item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}