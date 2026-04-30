import AsyncStorage from "@react-native-async-storage/async-storage";
import { Booking } from "@/src/types";

const KEY = "bookings";

// جلب الحجوزات
export const getBookings = async (): Promise<Booking[]> => {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

// إضافة حجز
export const addBooking = async (booking: Booking) => {
  const current = await getBookings();
  const updated = [...current, booking];
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
};