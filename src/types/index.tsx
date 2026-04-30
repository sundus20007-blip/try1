export type Trip = {
    id: string;
    title: string;
    location: string;
    price: number;
    image: string;
    description: string;
  };
  
  export type Booking = {
    id: string;
    tripId: string;
    date: string;
    status: "pending" | "confirmed" | "cancelled";
  };