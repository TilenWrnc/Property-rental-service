"use client"

import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { getUserReservations } from "@/prisma/reservation";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import CancelReservation from "../(components)/cancel-reservation";


type Reservation = {
    id: string;
    numOfGuests: number;
    startDate: Date,
    endDate: Date,
    property: {
        id: string;
        title: string;
        address: string,
        country: string,
        images: string[]
    }
};

const MyReservations = () => {
    const [reservations, setReservations] = useState<Reservation[] | undefined>();
    const { data: session } = useSession();

    const user = session?.user;

    
    useEffect(() => {
        async function fetchUserReservations() {

            if (!user) {
                return;
            }

           const data = await getUserReservations(user.id);
           setReservations(data);    
        }

        fetchUserReservations();
    }, [user])

    return ( 
       <div className="flex flex-col items-center py-10 px-5 md:px-10 gap-10">
        <h1 className="text-2xl md:text-4xl font-bold">My reservations</h1>

        {reservations && reservations.length > 0 ? (
            <div className="flex flex-col gap-6 w-full max-w-4xl">
            {reservations.map((reservation) => (
                <div
                key={reservation.id}
                className="border rounded-lg p-5 shadow-md flex flex-col md:flex-row md:justify-between"
                >
                <Link href={`/details/${reservation.property.id}`}>
                    <div className="flex gap-2 md:flex-row flex-col justify-center items-center">
                            <Image src={reservation.property.images[0]} alt="property image" width={100} height={100} className="rounded-md"/>
                        <div className="flex flex-col justify-center gap-3 items-center">
                            <h2 className="text-xl font-semibold">{reservation.property.title}</h2>
                            <p>{reservation.property.address} , {reservation.property.country}</p>
                        </div>
                    </div>
                </Link>

                <div className="flex flex-col gap-1 mt-3 md:mt-0 text-center">
                    <p>Guests: {reservation.numOfGuests}</p>
                    <p className="font-bold">
                        {new Date(reservation.startDate).toLocaleDateString()} - {" "}
                        {new Date(reservation.endDate).toLocaleDateString()}
                    </p>
                    <CancelReservation reservationId={reservation.id} propertyId={reservation.property.id}/>
                </div>
                </div>
            ))}
            </div>
        ) : (
            <p className="text-gray-500">You have no reservations yet.</p>
        )}
        </div>
    );
}
 
export default MyReservations;