import { type User, type InsertUser, type Booking, type InsertBooking, type TimeSlot, type InsertTimeSlot } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookings(): Promise<Booking[]>;
  getBookingsByDate(date: string): Promise<Booking[]>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;
  
  getTimeSlots(date: string): Promise<TimeSlot[]>;
  createTimeSlot(timeSlot: InsertTimeSlot): Promise<TimeSlot>;
  updateTimeSlotAvailability(id: string, isAvailable: boolean): Promise<TimeSlot | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private bookings: Map<string, Booking>;
  private timeSlots: Map<string, TimeSlot>;

  constructor() {
    this.users = new Map();
    this.bookings = new Map();
    this.timeSlots = new Map();
    
    // Initialize default time slots for today and tomorrow
    this.initializeTimeSlots();
  }

  private initializeTimeSlots() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    const dates = [
      today.toISOString().split('T')[0],
      tomorrow.toISOString().split('T')[0]
    ];
    
    const times = [
      '09:00', '10:30', '12:00', '14:00', '16:30', '18:00', '19:30'
    ];
    
    dates.forEach(date => {
      times.forEach((time, index) => {
        const id = randomUUID();
        const timeSlot: TimeSlot = {
          id,
          date,
          time,
          isAvailable: index !== 2, // Make 12:00 PM unavailable as example
          netNumber: (index % 5) + 1
        };
        this.timeSlots.set(id, timeSlot);
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { 
      ...insertBooking, 
      id,
      createdAt: new Date()
    };
    this.bookings.set(id, booking);
    
    // Update time slot availability
    const timeSlots = Array.from(this.timeSlots.values());
    const matchingSlot = timeSlots.find(slot => 
      slot.date === booking.date && 
      slot.time === booking.timeSlot && 
      slot.isAvailable
    );
    
    if (matchingSlot) {
      matchingSlot.isAvailable = false;
      this.timeSlots.set(matchingSlot.id, matchingSlot);
    }
    
    return booking;
  }

  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBookingsByDate(date: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(booking => booking.date === date);
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (booking) {
      booking.status = status;
      this.bookings.set(id, booking);
      return booking;
    }
    return undefined;
  }

  async getTimeSlots(date: string): Promise<TimeSlot[]> {
    return Array.from(this.timeSlots.values()).filter(slot => slot.date === date);
  }

  async createTimeSlot(insertTimeSlot: InsertTimeSlot): Promise<TimeSlot> {
    const id = randomUUID();
    const timeSlot: TimeSlot = { ...insertTimeSlot, id };
    this.timeSlots.set(id, timeSlot);
    return timeSlot;
  }

  async updateTimeSlotAvailability(id: string, isAvailable: boolean): Promise<TimeSlot | undefined> {
    const timeSlot = this.timeSlots.get(id);
    if (timeSlot) {
      timeSlot.isAvailable = isAvailable;
      this.timeSlots.set(id, timeSlot);
      return timeSlot;
    }
    return undefined;
  }
}

export const storage = new MemStorage();
