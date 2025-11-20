import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, Clock, MapPin, Users } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const BookingWidget = () => {
  const [date, setDate] = useState<Date>();
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!pickupLocation || !dropoffLocation || !date || !time || !passengers) {
      toast.error("Please fill in all fields");
      return;
    }

    toast.success("Calculating your premium ride...", {
      description: "We'll contact you shortly with pricing and availability."
    });
  };

  return (
    <div className="w-full glass-heavy rounded-3xl sm:rounded-[2rem] p-6 sm:p-8 md:p-10 lg:p-12 glow-soft shadow-glass-heavy">
      <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7 md:space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-7">
          
          {/* Pickup Location */}
          <div className="space-y-2.5">
            <Label htmlFor="pickup" className="text-foreground flex items-center gap-2 text-sm sm:text-base font-medium">
              <MapPin className="w-4 h-4 text-luxury-chrome" />
              Pickup Location
            </Label>
            <div className="relative group">
              <Input
                id="pickup"
                placeholder="Enter pickup address"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="glass-light border-glass-border/15 text-foreground placeholder:text-muted-foreground/70 
                          h-12 sm:h-13 md:h-14 rounded-xl text-base
                          focus:border-luxury-chrome/60 focus:ring-4 focus:ring-luxury-chrome/20 
                          transition-all duration-300 glow-inner
                          hover:border-luxury-chrome/40 hover:bg-glass-white/5"
              />
            </div>
          </div>

          {/* Drop-off Location */}
          <div className="space-y-2.5">
            <Label htmlFor="dropoff" className="text-foreground flex items-center gap-2 text-sm sm:text-base font-medium">
              <MapPin className="w-4 h-4 text-luxury-chrome" />
              Drop-off Location
            </Label>
            <Input
              id="dropoff"
              placeholder="Enter destination"
              value={dropoffLocation}
              onChange={(e) => setDropoffLocation(e.target.value)}
              className="glass-light border-glass-border/15 text-foreground placeholder:text-muted-foreground/70 
                        h-12 sm:h-13 md:h-14 rounded-xl text-base
                        focus:border-luxury-chrome/60 focus:ring-4 focus:ring-luxury-chrome/20 
                        transition-all duration-300 glow-inner
                        hover:border-luxury-chrome/40 hover:bg-glass-white/5"
            />
          </div>

          {/* Date Picker */}
          <div className="space-y-2.5">
            <Label className="text-foreground flex items-center gap-2 text-sm sm:text-base font-medium">
              <CalendarIcon className="w-4 h-4 text-luxury-chrome" />
              Date
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal h-12 sm:h-13 md:h-14 rounded-xl text-base",
                    "glass-light border-glass-border/15 glow-inner",
                    "hover:border-luxury-chrome/60 hover:bg-glass-white/5",
                    "focus:border-luxury-chrome/60 focus:ring-4 focus:ring-luxury-chrome/20",
                    "transition-all duration-300",
                    !date && "text-muted-foreground/70"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-luxury-chrome" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
               <PopoverContent className="w-auto p-0 glass-heavy border-glass-border/20 shadow-glass-heavy" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className="pointer-events-auto rounded-xl"
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time */}
          <div className="space-y-2.5">
            <Label htmlFor="time" className="text-foreground flex items-center gap-2 text-sm sm:text-base font-medium">
              <Clock className="w-4 h-4 text-luxury-chrome" />
              Time
            </Label>
            <Input
              id="time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="glass-light border-glass-border/15 text-foreground 
                        h-12 sm:h-13 md:h-14 rounded-xl text-base
                        focus:border-luxury-chrome/60 focus:ring-4 focus:ring-luxury-chrome/20 
                        transition-all duration-300 glow-inner
                        hover:border-luxury-chrome/40 hover:bg-glass-white/5"
            />
          </div>

          {/* Passengers */}
          <div className="space-y-2.5 md:col-span-2">
            <Label htmlFor="passengers" className="text-foreground flex items-center gap-2 text-sm sm:text-base font-medium">
              <Users className="w-4 h-4 text-luxury-chrome" />
              Number of Passengers
            </Label>
            <Select value={passengers} onValueChange={setPassengers}>
              <SelectTrigger className="glass-light border-glass-border/15 text-foreground 
                                       h-12 sm:h-13 md:h-14 rounded-xl text-base
                                       hover:border-luxury-chrome/60 hover:bg-glass-white/5
                                       focus:border-luxury-chrome/60 focus:ring-4 focus:ring-luxury-chrome/20
                                       transition-all duration-300 glow-inner">
                <SelectValue placeholder="Select number of passengers" />
              </SelectTrigger>
              <SelectContent className="glass-heavy border-glass-border/20 shadow-glass-heavy">
                {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                  <SelectItem key={num} value={num.toString()} className="focus:bg-glass-white/10">
                    {num} {num === 1 ? "Passenger" : "Passengers"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Submit Button with Elevated Style */}
        <Button
          type="submit"
          className="w-full h-14 sm:h-15 md:h-16 text-base sm:text-lg md:text-xl font-semibold rounded-xl sm:rounded-2xl 
                     bg-primary hover:bg-primary/90 text-primary-foreground 
                     transition-all duration-400 shadow-luxury
                     hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9),0_0_60px_rgba(255,255,255,0.15)]
                     hover:scale-[1.02] active:scale-[0.98]
                     focus:ring-4 focus:ring-primary/30"
        >
          Calculate & Schedule Driver
        </Button>
      </form>
    </div>
  );
};

export default BookingWidget;
