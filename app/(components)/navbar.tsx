"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useRouter } from "next/navigation";
import LogoAndUser from "./logo-and-user";

const Navbar = () => {
    const [startDate, setStartDate] = React.useState<Date>();
    const [endDate, setEndDate] = React.useState<Date>();
    const [guestCount, setGuestCount] = useState<number>(0)
    const router = useRouter();
    const [destination, setDestination] = useState<string>("");

    return (
        <nav className="bg-[#F7F7F7] flex flex-col pb-5">
            <LogoAndUser />
            <form className="flex flex-col 2xl:flex-row p-3 border-2 rounded-4xl max-w-[1500px] mx-auto gap-5 bg-white shadow-lg" onSubmit={(e) => {
                e.preventDefault();
                
                const params = new URLSearchParams();

                if (startDate) params.set("checkIn", startDate.toISOString());
                if (endDate) params.set("checkOut", endDate.toISOString());
                params.set("guests", guestCount.toString());
                if (startDate) params.set("checkIn", startDate.toISOString());

                router.push(`/${destination}?${params.toString()}`);

            }}>
                <div className="flex gap-2">
                    <Image src="/location.png" height={40} width={40} alt="location"/>
                    <Input placeholder="Search destinations" type="text" required value={destination} onChange={(e) => setDestination(e.target.value)}/>
                </div>
                <div className="flex gap-2">
                    <Image src="/person.png" height={40} width={40} alt="person"/>
                    <Input placeholder="Add guests" type="number" name="guests" min={1} onChange={(e) => setGuestCount(Number(e.target.value))} required/>
                </div>
                <div className="flex md:flex-row flex-col items-center gap-2">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            variant="outline"
                            data-empty={!startDate}
                            className="data-[empty=true]:text-muted-foreground w-[280px] justify-start text-left font-normal"
                            >
                            <CalendarIcon />
                            {startDate ? format(startDate, "PPP") : <span>Check in</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={startDate} onSelect={setStartDate} />
                        </PopoverContent>
                    </Popover>
                    <Image src="/calendar.png" height={40} width={40} alt="calendar"/>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            variant="outline"
                            data-empty={!endDate}
                            className="data-[empty=true]:text-muted-foreground w-[280px] justify-start text-left font-normal"
                            >
                            <CalendarIcon />
                            {endDate ? format(endDate, "PPP") : <span>Check out</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={endDate} onSelect={setEndDate} />
                        </PopoverContent>
                    </Popover>
                </div>
                
                <Button className="bg-red-400 hover:bg-red-400/80" type="submit">
                    <Image src="/search.png" height={30} width={30} alt="search" />
                    <p>Search</p>
                </Button>
            </form>
        </nav>
    );
}
 
export default Navbar;