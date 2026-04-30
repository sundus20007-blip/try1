import { View, FlatList } from "react-native";
import TripCard from "@/src/components/TripCard";
import { trips } from "@/src/data/trips";

export default function Explore() {
  return (
    <View style={{ padding: 16 }}>
      <FlatList
        data={trips}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TripCard trip={item} />}
      />
    </View>
  );
}