export interface ClinicInfo {
  name: string;
  type: string;
  tagline: string;
  neighborhood: string;
  city: string;
  address: string;
  addressLines: string[];
  fullAddress: string;
  phone: string;
  phoneRaw: string;
  googleRating: number;
  googleReviews: number;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  plusCode: string;
  mapsUrl: string;
}

export const CLINIC_DATA: ClinicInfo = {
  name: "Dr. Deepal's Dental Clinic",
  type: "Dental Clinic / Dentist",
  tagline: "Thoughtful dental care in Malabar Hill, Mumbai.",
  neighborhood: "Malabar Hill",
  city: "Mumbai",
  address: "Shop No. 9, Gate No. 2, L.D. Ruparel Marg, Near Priyadarshini Park, Malabar Hill, Mumbai 400006",
  addressLines: [
    "Shop No. 9, Gate No. 2,",
    "L.D. Ruparel Marg,",
    "Near Priyadarshini Park,",
    "Malabar Hill,",
    "Mumbai, Maharashtra 400006, India"
  ],
  fullAddress: "Shop No. 9, Gate No. 2, L.D. Ruparel Marg, Near Priyadarshini Park, Malabar Hill, Mumbai, Maharashtra 400006, India",
  phone: "079777 76136",
  phoneRaw: "07977776136",
  googleRating: 5.0,
  googleReviews: 83,
  hours: {
    weekdays: "Monday–Friday · 11 AM – 7 PM",
    saturday: "Saturday · 11 AM – 4 PM",
    sunday: "Sunday · Closed"
  },
  plusCode: "XR42+43 Mumbai, Maharashtra",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dr.+Deepal%27s+Dental+Clinic+Shop+No+9+Gate+No+2+LD+Ruparel+Marg+Malabar+Hill+Mumbai"
};
