import { deleteBooking, getBookings } from "@/src/storage/bookings";
import { Booking } from "@/src/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Text, TouchableOpacity, View } from "react-native";

export default function BookingScreen() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [deletingId, setDeletingId] = useState<string | null>(null);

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

  const confirmDelete = (bookingId: string) => {
    Alert.alert("تأكيد الحذف", "هل تريد حذف هذا الحجز؟", [
      { text: "إلغاء", style: "cancel" },
      {
        text: "حذف",
        style: "destructive",
        onPress: async () => {
          try {
            setDeletingId(bookingId);
            await deleteBooking(bookingId);
            setBookings((prev) => prev.filter((b) => b.id !== bookingId));
          } catch (error) {
            console.log("❌ Error deleting booking:", error);
            Alert.alert("خطأ", "صار خطأ أثناء الحذف. حاول مرة ثانية.");
          } finally {
            setDeletingId(null);
          }
        },
      },
    ]);
  };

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
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 10,
              marginTop: 10,
              backgroundColor: "#eee",
              borderRadius: 10,
            }}
          >
            <Text>🆔 Trip ID: {item.tripId}</Text>
            <Text>📌 Status: {item.status}</Text>
            <Text>📅 Date: {item.date}</Text>

            <TouchableOpacity
              onPress={() => confirmDelete(item.id)}
              disabled={deletingId === item.id}
              style={{
                marginTop: 10,
                backgroundColor: deletingId === item.id ? "#999" : "#d11a2a",
                paddingVertical: 10,
                borderRadius: 8,
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "center",
                gap: 8,
              }}
            >
              {deletingId === item.id ? (
                <ActivityIndicator color="#fff" />
              ) : null}
              <Text style={{ color: "#fff", fontWeight: "bold" }}>
                {deletingId === item.id ? "جارِ الحذف..." : "حذف"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
