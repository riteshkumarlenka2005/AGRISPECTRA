// User object example
// {
//   id: "123",
//   name: "John Doe",
//   email: "john@example.com",
//   avatar: "url" // optional
// }

// AuthContext example structure
// {
//   user: null or User object,
//   login: async (email, password) => {},
//   register: async (name, email, password) => {},
//   logout: () => {},
//   loading: boolean
// }

// FieldData example
// {
//   id: "field1",
//   name: "Field A",
//   area: 25.3,
//   coordinates: [[lat1, lng1], [lat2, lng2], ...],
//   ndvi: 0.78,
//   savi: 0.52,
//   ndwi: 0.31
// }

// AnalyticsData example
// {
//   ndvi: [{ date: "2025-09-10", value: 0.78 }, ...],
//   savi: [{ date: "2025-09-10", value: 0.52 }, ...],
//   ndwi: [{ date: "2025-09-10", value: 0.31 }, ...]
// }

// // You can export default empty objects for now
// export const User = {};
// export const AuthContextType = {};
// export const FieldData = {};
// export const AnalyticsData = {};


// index.js

// ========================
// User Object Example
// ========================
export const User = {
  id: "1",
  name: "Ritesh Lenka",
  email: "ritesh@example.com",
  avatar: "" // optional
};

// ========================
// AuthContext Example
// ========================
export const AuthContextType = {
  user: null, // or User object when logged in
  login: async (email, password) => {
    // Mock login logic
    if (email === "ritesh@example.com" && password === "Password123") {
      AuthContextType.user = { ...User };
      return AuthContextType.user;
    } else {
      throw new Error("Invalid email or password");
    }
  },
  register: async (name, email, password) => {
    // Mock registration logic
    AuthContextType.user = { id: "2", name, email, avatar: "" };
    return AuthContextType.user;
  },
  logout: () => {
    AuthContextType.user = null;
  },
  loading: false
};

// ========================
// Field Data Example
// ========================
export const FieldData = [
  {
    id: "field1",
    name: "Field A",
    area: 25.3, // in hectares
    coordinates: [
      [20.3, 85.8],
      [20.31, 85.81],
      [20.32, 85.79]
    ],
    ndvi: 0.78,
    savi: 0.52,
    ndwi: 0.31
  },
  {
    id: "field2",
    name: "Field B",
    area: 18.7,
    coordinates: [
      [20.35, 85.82],
      [20.36, 85.83],
      [20.34, 85.84]
    ],
    ndvi: 0.72,
    savi: 0.48,
    ndwi: 0.28
  }
];

// ========================
// Analytics Data Example
// ========================
export const AnalyticsData = {
  ndvi: [
    { date: "2025-09-01", value: 0.76 },
    { date: "2025-09-05", value: 0.77 },
    { date: "2025-09-10", value: 0.78 }
  ],
  savi: [
    { date: "2025-09-01", value: 0.50 },
    { date: "2025-09-05", value: 0.51 },
    { date: "2025-09-10", value: 0.52 }
  ],
  ndwi: [
    { date: "2025-09-01", value: 0.30 },
    { date: "2025-09-05", value: 0.29 },
    { date: "2025-09-10", value: 0.31 }
  ]
};
