import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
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
  sessionType: z.enum(['single', 'group', 'membership']),
  overs: z.number().optional(),
  duration: z.number().optional(),
  date: z.string().min(1, 'Date is required'),
  timeSlot: z.string().min(1, 'Time slot is required'),
  totalAmount: z.number().min(1, 'Total amount is required'),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export function BookingSection() {
  const [selectedSessionType, setSelectedSessionType] = useState<'single' | 'group' | 'membership'>('single');
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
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
      sessionType: 'single',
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

  const handlePricingSelect = (sessionType: 'single' | 'group' | 'membership', option: string | number) => {
    setSelectedSessionType(sessionType);
    form.setValue('sessionType', sessionType);
    
    let amount = 0;
    if (sessionType === 'single') {
      amount = PRICING.bowlingMachine.single[option as keyof typeof PRICING.bowlingMachine.single];
      form.setValue('overs', Number(option));
    } else if (sessionType === 'membership') {
      if (typeof option === 'number') {
        amount = PRICING.bowlingMachine.membership[option as keyof typeof PRICING.bowlingMachine.membership]?.discounted || 0;
      }
    }
    
    form.setValue('totalAmount', amount);
    setIsBookingDialogOpen(true);
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-charcoal to-deep-navy relative overflow-hidden" data-testid="booking-section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6" data-testid="booking-title">
            <span className="text-cricket-orange">Book</span> Your <span className="text-cricket-green">Session</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="booking-subtitle">
            Choose from single sessions or membership packages. All bookings include professional bowling machine access.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Single Sessions */}
          <Card className="glassmorphism rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300" data-testid="single-sessions-card">
            <CardContent className="p-0">
              <div className="w-16 h-16 bg-cricket-green rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-clock text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-poppins font-bold mb-4 text-cricket-green">Single Sessions</h3>
              <div className="space-y-3 mb-6">
                {Object.entries(PRICING.single).map(([overs, price]) => (
                  <div key={overs} className="flex justify-between items-center py-2 border-b border-white/10">
                    <span>{overs} Overs</span>
                    <span className="font-bold text-cricket-yellow">₹{price}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {Object.entries(PRICING.single).map(([overs, price]) => (
                  <Button
                    key={overs}
                    onClick={() => handlePricingSelect('single', Number(overs))}
                    className="w-full bg-cricket-green hover:bg-green-600 py-2 rounded-xl text-white font-semibold transition-all magnetic-btn"
                    data-testid={`button-book-${overs}-overs`}
                  >
                    Book {overs} Overs - ₹{price}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Group Packages */}
          <Card className="glassmorphism rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 relative" data-testid="group-packages-card">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-cricket-orange px-4 py-1 rounded-full text-sm font-bold">
              POPULAR
            </div>
            <CardContent className="p-0">
              <div className="w-16 h-16 bg-cricket-orange rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-users text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-poppins font-bold mb-4 text-cricket-orange">Group Packages</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span>4 Friends (2 hrs)</span>
                  <span className="font-bold text-cricket-yellow">₹{PRICING.group[4]}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span>Team Practice (3 hrs)</span>
                  <span className="font-bold text-cricket-yellow">₹{PRICING.group.team}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Tournament Prep</span>
                  <span className="font-bold text-cricket-yellow">₹{PRICING.group.tournament}</span>
                </div>
              </div>
              <div className="space-y-2">
                <Button
                  onClick={() => handlePricingSelect('group', 4)}
                  className="w-full bg-cricket-orange hover:bg-orange-600 py-2 rounded-xl text-white font-semibold transition-all magnetic-btn"
                  data-testid="button-book-group-4"
                >
                  Book 4 Friends - ₹{PRICING.group[4]}
                </Button>
                <Button
                  onClick={() => handlePricingSelect('group', 'team')}
                  className="w-full bg-cricket-orange hover:bg-orange-600 py-2 rounded-xl text-white font-semibold transition-all magnetic-btn"
                  data-testid="button-book-team"
                >
                  Book Team Practice - ₹{PRICING.group.team}
                </Button>
                <Button
                  onClick={() => handlePricingSelect('group', 'tournament')}
                  className="w-full bg-cricket-orange hover:bg-orange-600 py-2 rounded-xl text-white font-semibold transition-all magnetic-btn"
                  data-testid="button-book-tournament"
                >
                  Book Tournament Prep - ₹{PRICING.group.tournament}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Membership */}
          <Card className="glassmorphism rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300" data-testid="membership-card">
            <CardContent className="p-0">
              <div className="w-16 h-16 bg-cricket-yellow rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-crown text-deep-navy text-2xl"></i>
              </div>
              <h3 className="text-2xl font-poppins font-bold mb-4 text-cricket-yellow">Memberships</h3>
              <div className="space-y-3 mb-6">
                {Object.entries(PRICING.membership).map(([period, price]) => (
                  <div key={period} className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="capitalize">
                      {period === 'annual' ? 'Annual (Save 30%)' : period}
                    </span>
                    <span className="font-bold text-cricket-yellow">₹{price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {Object.entries(PRICING.membership).map(([period, price]) => (
                  <Button
                    key={period}
                    onClick={() => handlePricingSelect('membership', period)}
                    className="w-full bg-cricket-yellow hover:bg-yellow-500 py-2 rounded-xl text-deep-navy font-semibold transition-all magnetic-btn"
                    data-testid={`button-membership-${period}`}
                  >
                    Get {period === 'annual' ? 'Annual' : period.charAt(0).toUpperCase() + period.slice(1)} - ₹{price.toLocaleString()}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Real-time Availability Calendar */}
        <div className="mt-16 max-w-4xl mx-auto" data-testid="availability-calendar">
          <Card className="glassmorphism rounded-2xl p-8">
            <CardContent className="p-0">
              <h3 className="text-2xl font-poppins font-bold mb-6 text-center">Today's Availability</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {timeSlotsLoading ? (
                  <div className="col-span-full text-center">Loading availability...</div>
                ) : (
                  timeSlots?.map((slot: TimeSlot) => (
                    <div
                      key={slot.id}
                      className={`text-center p-3 rounded-xl cursor-pointer transition-all ${
                        slot.isAvailable 
                          ? 'glassmorphism hover:bg-cricket-green/20' 
                          : 'bg-cricket-orange/20 cursor-not-allowed'
                      }`}
                      data-testid={`timeslot-${slot.time}`}
                    >
                      <div className="font-semibold">
                        {new Date(`2000-01-01T${slot.time}`).toLocaleTimeString([], { 
                          hour: 'numeric', 
                          minute: '2-digit',
                          hour12: true 
                        })}
                      </div>
                      <div className={`text-sm ${slot.isAvailable ? 'text-cricket-green' : 'text-cricket-orange'}`}>
                        {slot.isAvailable ? 'Available' : 'Booked'}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Booking Dialog */}
      <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
        <DialogContent className="sm:max-w-md glassmorphism-dark" data-testid="booking-dialog">
          <DialogHeader>
            <DialogTitle className="text-cricket-green">Complete Your Booking</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="customerName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your full name" data-testid="input-customer-name" />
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
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your phone number" data-testid="input-customer-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="customerEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your email" data-testid="input-customer-email" />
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
                    <FormLabel>Date</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="date" 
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
                    <FormLabel>Time Slot</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-time-slot">
                          <SelectValue placeholder="Select a time slot" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {timeSlots?.filter((slot: TimeSlot) => slot.isAvailable).map((slot: TimeSlot) => (
                          <SelectItem key={slot.id} value={slot.time}>
                            {new Date(`2000-01-01T${slot.time}`).toLocaleTimeString([], { 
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
              
              <div className="bg-cricket-green/10 p-4 rounded-lg">
                <div className="text-center">
                  <div className="text-lg font-bold text-cricket-yellow">
                    Total Amount: ₹{form.watch('totalAmount')}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Button 
                  type="submit" 
                  className="flex-1 bg-cricket-green hover:bg-green-600"
                  data-testid="button-confirm-booking"
                >
                  Confirm Booking
                </Button>
                <Button 
                  type="button"
                  variant="outline" 
                  onClick={() => setIsBookingDialogOpen(false)}
                  data-testid="button-cancel-booking"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-cricket-green hover:bg-green-600 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl shadow-lg z-50 animate-bounce-slow"
        data-testid="floating-whatsapp-button"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </section>
  );
}
