"use server";

import { PropertyAmenity } from "@/app/hosting/page";
import { prisma } from "@/utils/prisma"
import path from "path";
import fs from "fs";
import { id } from "date-fns/locale";

export default async function getRecentProperties() {
    try {
        return await prisma.property.findMany({
            take: 7,
            select: {
                id: true,
                title: true,
                pricePerNight: true,
                guestCount: true,
                bedroomCount: true,
                country: true,
                city: true,
                address: true,
                category: true,
                images: true
            }
        })
    } catch (error) {
        console.log(error)
    }
};

export async function getPropertyByCountry(country: string) {
    try {
        return await prisma.property.findMany({
            where: {
                country: {
                    contains: country,
                    mode: "insensitive",
                }
            },
            select: {
                id: true,
                title: true,
                pricePerNight: true,
                guestCount: true,
                bedroomCount: true,
                country: true,
                city: true,
                address: true,
                category: true,
                images: true,
            }
        })
    } catch (error) {
        console.log(error)
    }
}

export async function getPropertyByCountryOrCity(countryOrCity: string, numOfGuests: number) {
    try {
        return await prisma.property.findMany({
            where: {
                OR: [
                    { country: {
                        contains: countryOrCity,
                        mode: "insensitive"
                    } },
                    { city: {
                        contains: countryOrCity,
                        mode: "insensitive"
                    } }
                ],
                guestCount: {
                    gte: numOfGuests,
                }
            },
            select: {
                id: true,
                title: true,
                pricePerNight: true,
                guestCount: true,
                bedroomCount: true,
                country: true,
                city: true,
                address: true,
                category: true,
                images: true,
                unavailableDates: true,
            }
        })
    } catch (error) {
        console.log(error)
    }
}

export async function getSingleProperty(propertyId:string) {
    try {
        return await prisma.property.findFirst({
            where: {
                id: propertyId,
            }, include: {
                host: {
                    select: {
                        id: true,
                        name: true,
                        image: true,
                    }
                },
                amenities: true,
            }
        });
    } catch (error) {
        console.log(error);
        return undefined;
    }
}

export async function createProperty(
        propertyCategory: string,
        guestCount: number,
        propertyBedrooms: number,
        propertyBeds: number,
        ameneties: PropertyAmenity[],
        title: string,
        description: string,
        price: number,
        address: string,
        city: string,
        country: string,
        userId: string,
        images: string[]
    ) {
    try {
        return await prisma.property.create({
            data: {
                category: propertyCategory,
                guestCount: guestCount,
                bedroomCount: propertyBedrooms,
                bedCount: propertyBeds, 
                 amenities: {
                    create: ameneties.map((amenity) => ({
                        name: amenity.name,
                        image: amenity.image,
                    })),
                },
                title: title,
                description: description,
                pricePerNight: price,
                address: address,
                city: city, 
                country: country,
                host: {
                    connect: {
                        id: userId,
                    }
                },
                images: images
            },
        })
    } catch (error) {
        console.log(error);
    }
};

export async function updateProperty(
        propertyCategory: string,
        guestCount: number,
        propertyBedrooms: number,
        propertyBeds: number,
        ameneties: PropertyAmenity[],
        title: string,
        description: string,
        price: number,
        address: string,
        city: string,
        country: string,
        propertyId: string,
        imageUrls: string [],
        ) {
    try {
        return await prisma.property.update({
            where: {
                id: propertyId,
            },
            data: {
                category: propertyCategory,
                guestCount: guestCount,
                bedroomCount: propertyBedrooms,
                bedCount: propertyBeds, 
                 amenities: {
                    deleteMany: {},
                    create: ameneties.map((amenity) => ({
                        name: amenity.name,
                        image: amenity.image,
                    })),
                },
                title: title,
                description: description,
                pricePerNight: price,
                address: address,
                city: city, 
                country: country,
                images: imageUrls
            },
        })
    } catch (error) {
        console.log(error);
    }
}

export async function getUserListings(userId:string) {
    try {
        return await prisma.property.findMany({
            where: {
                hostId: userId,
            },
            select: {
                id: true,
                images: true,
                title: true,
                category: true,
                address: true,
                country: true,
            }
        })
    } catch (error) {
        console.log(error);
        return [];
    }
}

export async function deleteListing(propertyId: string) {
    try {
        const property = await prisma.property.findUnique({
            where: { id: propertyId },
            select: { images: true }
        });

        if (!property) return;
        
        if (property.images.length > 0 && property.images) {
            property.images.forEach((imagePath) => {
                const filePath = path.join(process.cwd(), "public", imagePath);
                
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            })
        }

        await prisma.property.delete({
            where: {
                id: propertyId
            }
        });
    } catch (error) {
        console.log(error);
    }
}

export async function deleteImage(imageUrl: string, propertyId: string) {
   try {
        const filePath = path.join(process.cwd(), "public", imageUrl);

        const property = await prisma.property.findFirst({
            where: {
                id: propertyId,
            },
            select: {
                images: true,
            }
        });

        if (!property) {
            return;
        }

        const newImages = property.images.filter((image) => image !== imageUrl);

        await prisma.property.update({
            where: {
                id: propertyId
            },
            data: {
                images: newImages,
            }
        })

        fs.unlinkSync(filePath);

   } catch (error) {
    console.log(error)
   } 
}
