import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import createReservation, { getFirstAndLastUnavailableDate } from "@/prisma/reservation";
import { toast } from "sonner";
import { type DateRange } from "react-day-picker"

import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label";
import { date } from "better-auth";

interface ReservationProps {
    maxGuests: number;
    propertyId: string;
    unavailableDates: Date[];
}

const Reservation = ({ maxGuests, propertyId, unavailableDates }: ReservationProps) => {
    const [guestCount, setGuestCount] = useState<number>(1);
    const [fullName, setFullName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>()
    const [firstUnavailableDate, setFirstUnavailableDate] = React.useState<Date>();
    const [lastUnavailableDate, setLastUnavailableDate] = React.useState<Date>();
    const [currentMonth, setCurrentMonth] = useState(new Date());

    function isRangeOverlaping(start: Date, end: Date, unavailableDates: Date[]) {
        const startTime = start.getTime();
        const endTime = end.getTime();

        return unavailableDates.some((ud) => {
            const date = new Date(ud);
            date.setHours(0,0,0,0);
            return date.getTime() >= startTime && date.getTime() <= endTime;
        })
    }

    useEffect(() => {
        try {
            async function getFirstAndLastUnavailable() {
                if (!dateRange?.from) return;

                const firstAndLastUnavailableDate = await getFirstAndLastUnavailableDate(propertyId, dateRange.from);

                if (!firstAndLastUnavailableDate) {
                    return;
                }

                setFirstUnavailableDate(firstAndLastUnavailableDate.previous);
                setLastUnavailableDate(firstAndLastUnavailableDate.next);
                console.log (firstAndLastUnavailableDate.previous, firstAndLastUnavailableDate.next)
            };

            getFirstAndLastUnavailable();

        } catch (error) {
            console.log(error)
        }
    }, [dateRange?.from, dateRange?.to])

    async function handleCreateReservation() {
        try {
            if (!dateRange?.from || !dateRange.to) {
                toast.error("You need to set your dates!");
                return;
            }

            if (isRangeOverlaping(dateRange.from, dateRange.to, unavailableDates)) {
                toast.error("Selected dates overlap with unavailable dates!");
                return
            }    
    
            await createReservation(fullName, guestCount, dateRange.from, dateRange.to, propertyId);
            toast.success("Your reserevation was made successfully!")
            window.location.reload()
        } catch (error) {
            console.log(error)
        }
    }
    
    return ( 
        <form className="flex flex-col gap-3 w-fit m-auto mb-15 mt-5 items-center justify-center" onSubmit={(e) => {
                e.preventDefault();
                handleCreateReservation()
            }}>
            <Input placeholder="Full name" type="text" name="fullName" required className="bg-white" value={fullName} onChange={(e) => setFullName(e.target.value)}/>
            <Input placeholder="Email" type="email" name="email" required className="bg-white" value={email} onChange={(e) => setEmail(e.target.value)}/>
            <Calendar
                mode="range"
                month={currentMonth}
                onMonthChange={setCurrentMonth}
                selected={dateRange}
                onSelect={setDateRange}
                numberOfMonths={2}
                className="rounded-lg border shadow-sm"
                disabled={(date) => {
                    const d = new Date(date);
                    d.setHours(0, 0, 0, 0);

                    const today = new Date();
                    today.setHours(0, 0, 0, 0);

                    if (d < today) return true;

                    if (unavailableDates.some((ud) => new Date(ud).toDateString() === d.toDateString()))
                        return true;

                    return false;
                }}
            />
            <Label htmlFor="guests" className="text-neutral-500">Number of guest</Label>
            <Input placeholder="Add guests" type="number" name="guests" min={1} value={guestCount} onChange={(e) => setGuestCount(Number(e.target.value))} required max={maxGuests} className="bg-white"/>
            <Button className="bg-red-400 hover:bg-red-400/80" type="submit">
                <p>Reserve</p>
            </Button>
        </form>
    );
}
 
export default Reservation;