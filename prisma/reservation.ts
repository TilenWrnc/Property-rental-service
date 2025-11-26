"use server";

import { getDatesBetween } from "@/app/(helper functions)/get-dates-between";
import { prisma } from "@/utils/prisma";


export default async function createReservation(personName:string, numOfGuests: number, startDate: Date, endDate: Date, propertyId: string, userId: string) {
    try {
        await prisma.reservation.create({
            data: {
                fullName: personName,
                numOfGuests: numOfGuests,
                startDate: startDate,
                endDate: endDate,
                userId: userId,
                property: {
                    connect: {
                        id: propertyId
                    }
                },
                
            }
        })
        await setUnavailableDates(startDate, endDate, propertyId);
    } catch (error) {
        console.log(error)
    }
};


export async function setUnavailableDates(startDate: Date, endDate: Date, propertyId: string) {
    try {
        const unavailableDates = getDatesBetween(startDate, endDate)

        await prisma.property.update({
            where: {
                id: propertyId,
            },
            data: {
                unavailableDates: {
                    push: unavailableDates,
                }
            }
        })
    } catch (error) {
        console.log(error)
    }
};

export async function getUserReservations(userId: string) {
    try {
       return await prisma.reservation.findMany({
        where: {
            userId: userId,
        }, 
        select : {
            id: true,
            numOfGuests: true,
            startDate: true,
            endDate: true,
            property: {
                select: {
                    id: true,
                    title: true,
                    address: true,
                    country: true,
                    images: true,
                }
            }
        }
       })
    } catch (error) {
        console.log(error);
        return [];
    }
};

export async function cancelReservation(reservationId:string, propertyId: string) {
    try {
        const property = await prisma.property.findFirst({
            where: {
                id: propertyId,
            }
        });

        const dates = await prisma.reservation.delete({
            where: {
                id: reservationId,
            }
        });

        if (!property) {
            return;
        }

        const reservationDates = getDatesBetween(dates.startDate, dates.endDate);

        const updatedDates = property.unavailableDates.filter(
            date => !reservationDates.some(
                d => new Date(d).toDateString() === new Date(date).toDateString()
            )
        );

        await prisma.property.update({
            where: {
                id: propertyId,
            },
            data: { unavailableDates: updatedDates }
        })

        
    } catch (error) {
        console.log(error)
    }
}






