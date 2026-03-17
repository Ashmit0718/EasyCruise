// EasyCruise — Mock Data

export const currentUser = {
  name: "Ramesh Patil",
  phone: "9876543210",
  avatar: "RP",
  plan: "Standard",
  email: "ramesh.patil@gmail.com",
  address: "Flat 4B, Sunshine Residency, Koregaon Park, Pune — 411001",
};

export const drivers = [
  {
    id: 1,
    name: "Suresh Kumar",
    initials: "SK",
    rating: 4.9,
    trips: 142,
    eta: "3 mins",
    vehicle: "Maruti Swift",
    plate: "MH 12 AB 1234",
    familiar: true,
    topRated: false,
    avatarColor: "#3D7A6F",
    phone: "9823400001",
  },
  {
    id: 2,
    name: "Manoj Pawar",
    initials: "MP",
    rating: 4.8,
    trips: 218,
    eta: "5 mins",
    vehicle: "Honda Amaze",
    plate: "MH 12 CD 5678",
    familiar: false,
    topRated: true,
    avatarColor: "#C4510A",
    phone: "9823400002",
  },
  {
    id: 3,
    name: "Rajan Desai",
    initials: "RD",
    rating: 4.7,
    trips: 97,
    eta: "7 mins",
    vehicle: "Tata Tigor",
    plate: "MH 14 EF 9012",
    familiar: false,
    topRated: false,
    avatarColor: "#D97706",
    phone: "9823400003",
  },
  {
    id: 4,
    name: "Vikram Nair",
    initials: "VN",
    rating: 4.6,
    trips: 63,
    eta: "9 mins",
    vehicle: "Hyundai Grand i10",
    plate: "MH 12 GH 3456",
    familiar: false,
    topRated: false,
    avatarColor: "#5B7FA6",
    phone: "9823400004",
  },
];

export const recentRides = [
  {
    id: "RC001",
    from: "Koregaon Park",
    to: "Ruby Hall Clinic",
    date: "Today, 10:30 AM",
    fare: 177,
    driver: "Suresh Kumar",
    rating: 5,
    status: "completed",
    duration: "18 mins",
    distance: "6.2 km",
    payment: "UPI",
  },
  {
    id: "RC002",
    from: "Flat 4B, Sunshine Residency",
    to: "Shirdi Sai Baba Mandir, Camp",
    date: "Yesterday, 7:15 AM",
    fare: 203,
    driver: "Manoj Pawar",
    rating: 4,
    status: "completed",
    duration: "24 mins",
    distance: "7.9 km",
    payment: "UPI",
  },
  {
    id: "RC003",
    from: "Aundh, Pune",
    to: "D-Mart, Baner",
    date: "Mon, Mar 14 · 11:00 AM",
    fare: 134,
    driver: "Rajan Desai",
    rating: 5,
    status: "completed",
    duration: "12 mins",
    distance: "4.5 km",
    payment: "Cash",
  },
  {
    id: "RC004",
    from: "Pune Railway Station",
    to: "Koregaon Park",
    date: "Sun, Mar 13 · 3:45 PM",
    fare: 156,
    driver: "Vikram Nair",
    rating: 4,
    status: "completed",
    duration: "20 mins",
    distance: "5.8 km",
    payment: "UPI",
  },
  {
    id: "RC005",
    from: "Koregaon Park",
    to: "Balaji Hospital, Viman Nagar",
    date: "Fri, Mar 11 · 9:00 AM",
    fare: 198,
    driver: "Suresh Kumar",
    rating: 5,
    status: "completed",
    duration: "22 mins",
    distance: "6.8 km",
    payment: "UPI",
  },
];

export const familyMembers = [
  { name: "Priya", relation: "Daughter", phone: "9876500001", avatar: "PR" },
  { name: "Amit", relation: "Son", phone: "9876500002", avatar: "AM" },
];

export const adminStats = {
  ridesToday: 247,
  activeDrivers: 38,
  revenueToday: 44230,
  sosAlerts: 2,
};

export const activeRides = [
  { id: "EC-7841", senior: "Mrs. Lata Sharma", driver: "Suresh K.", status: "progress", from: "Baner", to: "KEM Hospital" },
  { id: "EC-7842", senior: "Mr. A. Iyer", driver: "Manoj P.", status: "arriving", from: "Viman Nagar", to: "Deenanath Hospital" },
  { id: "EC-7843", senior: "Mrs. Sunita Rae", driver: "Rajan D.", status: "waiting", from: "Camp", to: "Shirdi Mandir, Camp" },
  { id: "EC-7844", senior: "Mr. G. Kulkarni", driver: "Vikram N.", status: "progress", from: "Kothrud", to: "Ruby Hall Clinic" },
  { id: "EC-7845", senior: "Mrs. Meena Joshi", driver: "Arjun S.", status: "arriving", from: "Aundh", to: "D-Mart, Aundh" },
];

export const weeklyRides = [
  { day: "Mon", rides: 198 },
  { day: "Tue", rides: 221 },
  { day: "Wed", rides: 247 },
  { day: "Thu", rides: 189 },
  { day: "Fri", rides: 265 },
  { day: "Sat", rides: 312 },
  { day: "Sun", rides: 283 },
];

export const quickDestinations = [
  { label: "Hospital", icon: "🏥", address: "Ruby Hall Clinic, Wanowrie" },
  { label: "Temple", icon: "🛕", address: "Shirdi Sai Baba Mandir, Camp" },
  { label: "Market", icon: "🛒", address: "D-Mart, Baner" },
  { label: "Home", icon: "🏠", address: "Flat 4B, Sunshine Residency" },
];

export const rideTypes = [
  { id: "standard", label: "Standard", desc: "Comfortable sedan", fare: 150, icon: "🚗" },
  { id: "assisted", label: "Assisted", desc: "Driver helps you board & alight", fare: 220, icon: "🤝" },
  { id: "premium", label: "Premium", desc: "Spacious SUV, extra legroom", fare: 350, icon: "✨" },
];

export const breakEvenData = {
  fixedCost: 1100000,
  farePerRide: 30,
  totalRides: 40000,
  breakEvenRides: 36667,
  surplus: 100000,
};

export const savedAddresses = [
  { label: "Home", address: "Flat 4B, Sunshine Residency, Koregaon Park" },
  { label: "Hospital", address: "Ruby Hall Clinic, Wanowrie, Pune" },
  { label: "Temple", address: "Shirdi Sai Baba Mandir, Kasba Peth" },
];

export const emergencyContacts = [
  { name: "Priya Patil", relation: "Daughter", phone: "9876500001" },
  { name: "Amit Patil", relation: "Son", phone: "9876500002" },
  { name: "Dr. Mehta", relation: "Family Doctor", phone: "9800012345" },
];
