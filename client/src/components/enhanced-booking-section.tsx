import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiRequest } from '@/lib/queryClient';
import { queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { PRICING, CONTACT_INFO, TIME_SLOTS } from '@/lib/constants';
import type { TimeSlot } from '@shared/schema';

const bookingFormSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerPhone: z.string().min(10, 'Phone number must be at least 10 digits'),
  customerEmail: z.string().email('Invalid email address').optional().or(z.literal('')),
  sessionType: z.enum(['bowlingMachine', 'kickGoal', 'groundBooking']),
  overs: z.number().optional(),
  duration: z.number().optional(),
  date: z.string().min(1, 'Date is required'),
  timeSlot: z.string().min(1, 'Time slot is required'),
  totalAmount: z.number().min(1, 'Total amount is required'),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export function EnhancedBookingSection() {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<{
    type: string;
    title: string;
    amount: number;
    details: string;
  } | null>(null);
  const { toast } = useToast();

  const { data: timeSlots, isLoading: timeSlotsLoading } = useQuery({
    queryKey: ['/api/timeslots', selectedDate],
    enabled: !!selectedDate,
  });

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      sessionType: 'bowlingMachine',
      date: selectedDate,
      timeSlot: '',
      totalAmount: 0,
    },
  });

  const onSubmit = async (values: BookingFormValues) => {
    try {
      await apiRequest('POST', '/api/bookings', values);
      await queryClient.invalidateQueries({ queryKey: ['/api/timeslots'] });
      toast({
        title: 'Booking Successful!',
        description: 'Your booking has been confirmed. We will contact you shortly.',
      });
      setIsBookingDialogOpen(false);
      form.reset();
    } catch (error) {
      toast({
        title: 'Booking Failed',
        description: 'Please try again or contact us directly.',
        variant: 'destructive',
      });
    }
  };

  const handleBookingSelect = (type: string, title: string, amount: number, details: string) => {
    setSelectedBooking({ type, title, amount, details });
    form.setValue('sessionType', type as 'bowlingMachine' | 'kickGoal' | 'groundBooking');
    form.setValue('totalAmount', amount);
    setIsBookingDialogOpen(true);
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-deep-charcoal via-charcoal to-deep-navy relative overflow-hidden" data-testid="enhanced-booking-section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6" data-testid="booking-title">
            <span className="text-cricket-ball-red" style={{ fontFamily: 'Montserrat, sans-serif' }}>BOOK YOUR</span>
            <br />
            <span className="text-golden-light" style={{ fontFamily: 'Montserrat, sans-serif' }}>GAME SESSION</span>
          </h2>
          <p className="text-xl text-spotlight-glow max-w-3xl mx-auto" data-testid="booking-subtitle">
            Professional cricket training with world-class bowling machines and expert coaching
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Bowling Machine Sessions */}
          <Card className="glassmorphism rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 border-cricket-ball-red/30" data-testid="bowling-machine-card">
            <CardContent className="p-0">
              <div className="w-20 h-20 bg-gradient-to-br from-cricket-ball-red to-red-700 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <i className="fas fa-baseball-ball text-spotlight-glow text-3xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-cricket-ball-red" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                BOWLING MACHINE
              </h3>
              <p className="text-gray-300 mb-6">Professional bowling machine sessions (Outdoor)</p>
              
              <div className="space-y-3 mb-6">
                {Object.entries(PRICING.bowlingMachine.single).map(([overs, price]) => (
                  <div key={overs} className="flex justify-between items-center py-2 border-b border-golden-light/20">
                    <span className="text-spotlight-glow">{overs} Overs</span>
                    <span className="font-bold text-golden-light">₹{price}</span>
                  </div>
                ))}
                <div className="text-sm text-gray-400 mt-3">
                  + ₹{PRICING.bowlingMachine.sharingCost} extra for sharing
                </div>
              </div>
              
              <div className="space-y-2">
                {Object.entries(PRICING.bowlingMachine.single).map(([overs, price]) => (
                  <Button
                    key={overs}
                    onClick={() => handleBookingSelect('bowlingMachine', `${overs} Overs Bowling`, price, `Professional bowling machine session`)}
                    className="w-full bg-gradient-to-r from-cricket-ball-red to-red-700 hover:from-red-700 hover:to-cricket-ball-red py-3 rounded-xl text-spotlight-glow font-bold transition-all magnetic-btn shadow-lg"
                    data-testid={`button-bowling-${overs}-overs`}
                  >
                    Book {overs} Overs - ₹{price}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Kick & Goal Academy */}
          <Card className="glassmorphism rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 border-golden-light/30 relative" data-testid="kick-goal-card">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-golden-light to-yellow-400 px-4 py-1 rounded-full text-sm font-bold text-deep-charcoal">
              FOOTBALL ACADEMY
            </div>
            <CardContent className="p-0">
              <div className="w-20 h-20 bg-gradient-to-br from-golden-light to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <i className="fas fa-futbol text-deep-charcoal text-3xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-golden-light" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                KICK & GOAL ACADEMY
              </h3>
              <p className="text-gray-300 mb-6">Professional football coaching for boys & girls</p>
              
              <div className="space-y-3 mb-6">
                <div className="glassmorphism rounded-xl p-4">
                  <div className="font-bold text-golden-light">Registration: ₹{PRICING.kickGoalAcademy.registration}</div>
                  <div className="text-sm text-gray-400">Annual fee</div>
                </div>
                <div className="glassmorphism rounded-xl p-4">
                  <div className="font-bold text-cricket-ball-red">Monthly: ₹{PRICING.kickGoalAcademy.monthly}</div>
                  <div className="text-sm text-gray-400">{PRICING.kickGoalAcademy.timing}</div>
                  <div className="text-sm text-gray-400">{PRICING.kickGoalAcademy.days}</div>
                </div>
              </div>
              
              <div className="space-y-2">
              <h2 className="text-lg font-bold text-golden-light mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>One-Time Payment Packages</h2>
                {Object.entries(PRICING.kickGoalAcademy.packages).map(([months, pkg]) => (
                  <Button
                    key={months}
                    onClick={() => handleBookingSelect('kickGoal', `${months} Month Football Package`, pkg.oneTime, `Professional football coaching package`)}
                    className="w-full bg-gradient-to-r from-golden-light to-yellow-400 hover:from-yellow-400 hover:to-golden-light py-3 rounded-xl text-deep-charcoal font-bold transition-all magnetic-btn shadow-lg"
                    data-testid={`button-football-${months}-months`}
                  >
                    {months} Months - ₹{pkg.oneTime.toLocaleString()}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Ground Booking */}
          <Card className="glassmorphism rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 border-cricket-green/30" data-testid="ground-booking-card">
            <CardContent className="p-0">
              <div className="w-20 h-20 bg-gradient-to-br from-cricket-green to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <i className="fas fa-map-marked-alt text-spotlight-glow text-3xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-cricket-green" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                GROUND BOOKING
              </h3>
              <p className="text-gray-300 mb-6">Book the entire ground for your events</p>
              
              <div className="space-y-3 mb-6">
                <div className="glassmorphism rounded-xl p-4">
                  <div className="font-bold text-cricket-green">Weekday Morning</div>
                  <div className="text-sm text-golden-light">₹{PRICING.groundBooking.weekday.morning.rate}/- | ₹{PRICING.groundBooking.weekday.morning.hourly}/hour</div>
                  <div className="text-xs text-gray-400">{PRICING.groundBooking.weekday.morning.time}</div>
                </div>
                <div className="glassmorphism rounded-xl p-4">
                  <div className="font-bold text-cricket-ball-red">Weekend/Evening</div>
                  <div className="text-sm text-golden-light">₹{PRICING.groundBooking.weekend.rate}/- | ₹{PRICING.groundBooking.weekend.hourly}/hour</div>
                  <div className="text-xs text-gray-400">Premium timing</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Button
                  onClick={() => handleBookingSelect('groundBooking', 'Ground Booking - Weekday', PRICING.groundBooking.weekday.morning.rate, 'Full ground booking for weekday')}
                  className="w-full bg-gradient-to-r from-cricket-green to-green-600 hover:from-green-600 hover:to-cricket-green py-3 rounded-xl text-spotlight-glow font-bold transition-all magnetic-btn shadow-lg"
                  data-testid="button-ground-weekday"
                >
                  Weekday - ₹{PRICING.groundBooking.weekday.morning.rate}
                </Button>
                <Button
                  onClick={() => handleBookingSelect('groundBooking', 'Ground Booking - Weekend', PRICING.groundBooking.weekend.rate, 'Full ground booking for weekend')}
                  className="w-full bg-gradient-to-r from-cricket-ball-red to-red-700 hover:from-red-700 hover:to-cricket-ball-red py-3 rounded-xl text-spotlight-glow font-bold transition-all magnetic-btn shadow-lg"
                  data-testid="button-ground-weekend"
                >
                  Weekend - ₹{PRICING.groundBooking.weekend.rate}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Real-time Availability Calendar */}
        {/* <div className="mt-16 max-w-4xl mx-auto" data-testid="availability-calendar">
          <Card className="glassmorphism rounded-2xl p-8 border-golden-light/30">
            <CardContent className="p-0">
              <h3 className="text-3xl font-bold mb-6 text-center text-golden-light" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                TODAY'S AVAILABILITY
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {timeSlotsLoading ? (
                  <div className="col-span-full text-center text-spotlight-glow">Loading availability...</div>
                ) : (
                  timeSlots?.map((slot: TimeSlot) => (
                    <div
                      key={slot.id}
                      className={`text-center p-4 rounded-xl cursor-pointer transition-all ${
                        slot.isAvailable 
                          ? 'glassmorphism hover:bg-cricket-green/20 border border-cricket-green/30' 
                          : 'bg-cricket-ball-red/20 cursor-not-allowed border border-cricket-ball-red/30'
                      }`}
                      data-testid={`timeslot-${slot.time}`}
                    >
                      <div className="font-bold text-spotlight-glow">
                        {new Date(`2000-01-01T${slot.time}`).toLocaleTimeString([], { 
                          hour: 'numeric', 
                          minute: '2-digit',
                          hour12: true 
                        })}
                      </div>
                      <div className={`text-sm font-semibold ${slot.isAvailable ? 'text-cricket-green' : 'text-cricket-ball-red'}`}>
                        {slot.isAvailable ? 'Available' : 'Booked'}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div> */}

        {/* Quick Contact */}
        <div className="text-center mt-12">
          <p className="text-spotlight-glow mb-4">Need help choosing? Contact us directly!</p>
          <a 
            href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-gradient-to-r from-cricket-green to-green-600 hover:from-green-600 hover:to-cricket-green px-8 py-4 rounded-full text-spotlight-glow font-bold text-lg transition-all magnetic-btn shadow-2xl"
            data-testid="whatsapp-contact-button"
          >
            <i className="fab fa-whatsapp mr-3 text-xl"></i>
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Booking Dialog */}
      <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
        <DialogContent className="sm:max-w-md glassmorphism-dark border-golden-light/30" data-testid="booking-dialog">
          <DialogHeader>
            <DialogTitle className="text-golden-light text-xl font-bold">
              Complete Your Booking
            </DialogTitle>
            {selectedBooking && (
              <div className="text-sm text-gray-300">
                {selectedBooking.title} - ₹{selectedBooking.amount}
              </div>
            )}
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="customerName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-spotlight-glow">Full Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your full name" className="bg-deep-charcoal/50 border-golden-light/30 text-spotlight-glow" data-testid="input-customer-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="customerPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-spotlight-glow">Phone Number</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your phone number" className="bg-deep-charcoal/50 border-golden-light/30 text-spotlight-glow" data-testid="input-customer-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-spotlight-glow">Date</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="date" 
                        className="bg-deep-charcoal/50 border-golden-light/30 text-spotlight-glow"
                        onChange={(e) => {
                          field.onChange(e);
                          setSelectedDate(e.target.value);
                        }}
                        data-testid="input-booking-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="timeSlot"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-spotlight-glow">Time Slot</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-deep-charcoal/50 border-golden-light/30 text-spotlight-glow" data-testid="select-time-slot">
                          <SelectValue placeholder="Select a time slot" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-deep-charcoal border-golden-light/30">
                        {TIME_SLOTS.map((time) => (
                          <SelectItem key={time} value={time} className="text-spotlight-glow hover:bg-golden-light/10">
                            {new Date(`2000-01-01T${time}`).toLocaleTimeString([], { 
                              hour: 'numeric', 
                              minute: '2-digit',
                              hour12: true 
                            })}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-cricket-ball-red to-red-700 hover:from-red-700 hover:to-cricket-ball-red text-spotlight-glow font-bold py-3 shadow-lg"
                  data-testid="button-confirm-booking"
                >
                  Confirm Booking
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsBookingDialogOpen(false)}
                  className="border-golden-light/30 text-golden-light hover:bg-golden-light/10"
                  data-testid="button-cancel-booking"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </section>
  );
}