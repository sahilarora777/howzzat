export const CRICKET_COLORS = {
  cricketBallRed: '#B71C1C',
  goldenLight: '#FFD700',
  deepCharcoal: '#0A0A0A',
  spotlightGlow: '#FFFFFF',
  green: '#00C851',
  orange: '#FF4500',
  deepNavy: '#0F172A',
  charcoal: '#1E293B'
} as const;

// Import your real facility images
import facilityImage1 from '@assets/2024-01-21 (4)_1754908523145.jpg';
import facilityImage2 from '@assets/unnamed_1754908523148.jpg';
import facilityImage3 from '@assets/2024-01-21 (3)_1754908523149.jpg';
import facilityImage4 from '@assets/2024-01-21 (2)_1754908523150.jpg';
import facilityImage5 from '@assets/2024-01-21 (1)_1754908523151.jpg';
import facilityImage6 from '@assets/2024-01-21_1754908523152.jpg';

export const FACILITY_IMAGES = [
  facilityImage1,
  facilityImage2,
  facilityImage3,
  facilityImage4,
  facilityImage5,
  facilityImage6
];

export const PRICING = {
  bowlingMachine: {
    single: {
      5: 150,   // 5 overs - ₹150
      10: 250,  // 10 overs - ₹250
      20: 350,  // 20 overs - ₹350
      30: 450,  // 30 overs - ₹450
      40: 550   // 40 overs - ₹550
    },
    membership: {
      5: { charge: 150, sessions: 30, amount: 4500, discounted: 2500, saved: 2000, validity: 120 },
      10: { charge: 250, sessions: 30, amount: 7500, discounted: 4000, saved: 3500, validity: 120 },
      20: { charge: 350, sessions: 30, amount: 10500, discounted: 6000, saved: 4500, validity: 120 },
      30: { charge: 450, sessions: 30, amount: 13500, discounted: 7500, saved: 6000, validity: 120 },
      40: { charge: 550, sessions: 30, amount: 16500, discounted: 9000, saved: 7500, validity: 120 }
    },
    sharingCost: 100 // Extra ₹100 for sharing at bowling machine
  },
  kickGoalAcademy: {
    registration: 750, // Annual registration fee
    monthly: 1950,     // Monthly fees
    timing: '4:00 PM to 7:00 PM',
    days: 'Monday to Friday',
    packages: {
      3: { amount: 5850, oneTime: 5250, saved: 600 },
      6: { amount: 11700, oneTime: 9900, saved: 1800 },
      9: { amount: 17550, oneTime: 13950, saved: 3600 },
      12: { amount: 23400, oneTime: 17400, saved: 6000 }
    }
  },
  groundBooking: {
    weekday: {
      morning: { time: '5 AM to 4 PM', rate: 1700, hourly: 1200 },
      evening: { time: '7 PM to 6 AM', rate: 2000, hourly: 1500 }
    },
    weekend: {
      rate: 2000,
      hourly: 1500
    },
    packages: {
      8: { hours: 10, amount: 12000, redeemed: 18000, saved: 6000, validity: 60 },
      18: { hours: 25, amount: 25000, redeemed: 45000, saved: 20000, validity: 90 }
    },
    studentDiscount: 0.4, // 40% discount for students (5 AM to 4 PM, Mon-Fri)
    ballCharge: 70
  }
} as const;

export const TIME_SLOTS = [
  '05:00', '06:00', '07:00', '08:00', '09:00', '10:00',
  '11:00', '12:00', '13:00', '14:00', '15:00', '16:00',
  '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'
];

export const CONTACT_INFO = {
  phone: '+91 80130 88898',
  whatsapp: '918013088898',
  email: 'info@sayhowzzat.com',
  instagram: '@sayhouzzat',
  address: 'Opposite HDFC Bank, Jindal Chowk, Hisar, Haryana',
  timing: '5:00 AM to 11:00 PM',
  social: {
    instagram: '@sayhouzzat',
    facebook: 'sayhouzzat',
    youtube: 'sayhouzzat'
  }
} as const;
