"use client";

import { useEffect, useState } from "react";
import { Listing } from "../page";
import { useParams, useSearchParams } from "next/navigation";
import { getPropertyByCountryOrCity } from "@/prisma/property";
import Propertys from "../../(components)/propertys";
import { Loader } from "lucide-react";

const Destination = () => {
    const [listings, setListings] = useState<Listing[] | undefined>(undefined);
    const params  = useParams();
    const searchParams = useSearchParams();
    const destination = params.destination as string;
    
    if (!destination) {
        return;
    }

    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");
    const guestCountParam = searchParams.get("guests");
    const guestCount = guestCountParam ? parseInt(guestCountParam) : 1;

    useEffect(() => {
        async function getCountry() {
            try {
                const propertys = await getPropertyByCountryOrCity(destination, guestCount);
                setListings(propertys)
            } catch (error) {
                console.log(error)
            }
        };

        getCountry();
    }, [destination, checkIn, checkOut, guestCount]);

    if (!listings) {
        return (
        <Loader className="animate-spin m-auto mt-10"/>
        )
    };

    if (listings.length === 0 ) {
        return (
            <div className="text-center text-xl text-neutral-600 mt-10">
                There is no listing based on your desired location
            </div>
        )
    }
    
    return ( 
        <div className="mt-10">
            <Propertys propertys={listings}/>
        </div>
     );
}
 
export default Destination;