"use server";

import { prisma } from "@/utils/prisma";


export default async function createReservation(personName:string, numOfGuests: number, startDate: Date, endDate: Date, propertyId: string) {
    try {
        await prisma.reservation.create({
            data: {
                fullName: personName,
                numOfGuests: numOfGuests,
                startDate: startDate,
                endDate: endDate,
                property: {
                    connect: {
                        id: propertyId
                    }
                }
            }
        })
        await setUnavailableDates(startDate, endDate, propertyId);
    } catch (error) {
        console.log(error)
    }
};

function getDatesBetween(startDate: Date, endDate: Date): Date[] {
  const dates: Date[] = [];
  const current = new Date(startDate);

  while (current <= endDate) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1); 
  }

  return dates;
}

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

export async function getFirstAndLastUnavailableDate(propertyId: string, selectedDate: Date): Promise< { previous?: Date, next?: Date } | undefined> {
    try {
        const property = await prisma.property.findFirst({
            where: {
                id: propertyId,
            },
            select :{
                unavailableDates: true,
            }
        });

        if (!property || property.unavailableDates.length === 0) return undefined;

        const selected = new Date(selectedDate);
        selected.setHours(0, 0, 0, 0);

        const filteredDates = property.unavailableDates
            .map((date) => {
                const newDate = new Date(date);
                newDate.setHours(0, 0, 0, 0);
                return newDate;
            })
            .sort((a, b) => a.getTime() - b.getTime());

        let previous: Date | undefined = undefined;
        let next: Date | undefined = undefined;

        for (const date of filteredDates) {
            if (date.getTime() < selected.getTime()) {
                previous = date; 
            }
            if (date.getTime() > selected.getTime()) {
                next = date;
                break; 
            }
        }

        return { previous, next };

    } catch (error) {
        console.log(error);
        return undefined;
    }
};




