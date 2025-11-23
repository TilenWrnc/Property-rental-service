"use client";

import ImageCarousel from "@/app/(components)/image-carousel";
import Reservation from "@/app/(components)/reservation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getSingleProperty } from "@/prisma/property";
import { Heart, Loader } from "lucide-react";
import Image from "next/image";
import { useParams} from "next/navigation";
import { useEffect, useState } from "react";
import * as React from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { DialogTitle } from "@radix-ui/react-dialog";

type Host = {
  id: string;
  name: string;
  image?: string | null;
};

export type PropertyAmenity = {
  id: string;
  name: string;
  image: string;
};

export type Listing = {
  id: string;
  title: string;
  description: string;
  pricePerNight: number;
  guestCount: number;
  bedroomCount: number;
  bedCount: number;
  country: string;
  city: string;
  address: string;
  category: string;
  amenities: PropertyAmenity[];
  images: string[];
  unavailableDates: Date[];
  host: Host;
  hostId: string;
};

const PropertyDetails = () => {
  const [property, setProperty] = useState<Listing | undefined>(undefined);
  const params = useParams();
  const propertyId = params.propertyId as string;

  useEffect(() => {
    async function getProperty() {
      try {
        const property = await getSingleProperty(propertyId);
        if (property) {
          setProperty(property);
        }
      } catch (error) {
        console.log(error);
      }
    }

    getProperty();
  }, [propertyId]);

  if (!property) {
    return <Loader className="animate-spin m-auto mt-20" />;
  }

  return (
    <div className="bg-white flex flex-col md:flex-row justify-center py-10 px-5 md:px-10 gap-10 relative">
      
      <div className="flex-1 max-w-4xl flex flex-col gap-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">{property.title}</h1>
            <p className="text-2xl font-semibold text-red-500">{property.pricePerNight} € / night</p>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            {property.host.image && (
              <Image
                src={property.host.image}
                width={50}
                height={50}
                alt={property.host.name}
                className="rounded-full"
              />
            )}
            <p className="font-medium">{property.host.name}</p>
            <Heart size={30} className="text-red-400 cursor-pointer" />
          </div>
        </div>

        <div className="w-full h-96">
        <ImageCarousel images={property.images} />
        </div>

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-semibold mb-2">{property.category} in {property.city}, {property.country}</h2>
          <p className="text-gray-700 mb-4">{property.guestCount} guests • {property.bedroomCount} bedrooms • {property.bedCount} beds</p>
          <Separator className="my-4 bg-gray-300" />

          <h3 className="text-xl font-semibold mb-2">About this place</h3>
          <p className="text-gray-700 leading-relaxed">{property.description}</p>

          <h3 className="text-xl font-semibold mt-6 mb-4">What this place offers</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-5">
            {property.amenities.map((amenity) => (
                <div key={amenity.id} className="flex flex-col items-center text-center">
                <Image 
                    src={amenity.image} 
                    width={40} 
                    height={40} 
                    alt={amenity.name} 
                    className="mb-1" 
                />
                <p className="text-gray-700 text-sm">{amenity.name}</p>
                </div>
            ))}
          </div>
        </div>
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="continue" size="lg" className="w-full mb-15">Reserve now</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DialogTitle className="text-xl font-bold text-center">
              Make your reservation
            </DialogTitle>
            <Reservation maxGuests={property.guestCount} propertyId={propertyId} unavailableDates={property.unavailableDates}/>
          </DrawerContent>
        </Drawer>
      </div>

    </div>
  );
};

export default PropertyDetails;
