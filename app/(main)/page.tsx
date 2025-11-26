"use client";

import getRecentProperties, { getPropertyByCountry } from "@/prisma/property";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import Propertys from "../(components)/propertys";
import Image from "next/image";

export type Listing = {
  id: string;
  title: string;
  pricePerNight: number;
  guestCount: number;
  bedroomCount: number;
  country: string;
  city: string | null;
  address: string | null;
  category: string;
  images: string[];
  unavailableDates?: Date[];
};

export type ListingPerCountry = {
  country: string;
  flag: string;
  propertys: Listing[];
}

export default function Home() {
  const [listings, setListings] = useState<Listing[] | undefined>(undefined);
  const [userCountry, setUserCountry] = useState<string | null>(null);
  const [neighborCountries, setNeighborCountries] = useState<ListingPerCountry[]>([]);

  useEffect(() => {
    async function getListings() {
      const recentListing = await getRecentProperties();
      setListings(recentListing);
    }

    async function fetchCountry() {
      try {
        const res = await fetch("https://ipapi.co/json");
        const data = await res.json();
        setUserCountry(data.country_name);

        const neighbors = await getNeighboringCountries(data.country_name);

        const neighborListing = await Promise.all(
          neighbors.map(async(neighbor) => {
            const countryListing = await getPropertyByCountry(neighbor.name);

            if (!countryListing || countryListing.length === 0) return null;

            return { country: neighbor.name, flag: neighbor.flag ,propertys: countryListing };
          })
        );

        const filteredNeighbors = neighborListing.filter(Boolean) as ListingPerCountry[] 

        setNeighborCountries(filteredNeighbors);

      } catch (error) {
        console.log(error)
      }
    }

    async function getNeighboringCountries(countryName: string): Promise<{name: string, flag: string }[]>  {
      try {
        const res = await fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`);
        const data = await res.json();

        if (!data[0].borders) {
          return [];
        }

        const borderCodes = data[0].borders.join(",");
        const borderRes = await fetch(`https://restcountries.com/v3.1/alpha?codes=${borderCodes}`);
        const borderData = await borderRes.json();

        return borderData.map((c: any) => ({
          name: c.name.common,
          flag: c.flags.png  
        }));
      } catch (error) {
        console.log(error);
        return [];
      }
    }

    fetchCountry();
    getListings();

  }, [])

  if (!listings) {
    return (
      <Loader className="animate-spin m-auto mt-10"/>
    )
  };

  return (
    <div className="flex flex-col">
      {listings.length == 0 ? (
        <p className="text-center mt-15 text-2xl text-neutral-400">There are currently no listings</p>
      ) : (
        <div>
          <h1 className="text-2xl font-bold ml-15 my-3 ">Recently added</h1>
          <Propertys propertys={listings}/>
          {userCountry && (
            <div className="mb-20">
              <h1 className="text-3xl font-bold ml-15 my-3">Near you</h1>
              {neighborCountries.length === 0 ? (
                <p className="text-center mt-15 text-2xl text-neutral-400">There are currently no listings</p>
              ): (
                neighborCountries.map((neighbor) => (
                  <div key={neighbor.country} className="ml-10">
                    <div className="flex ml-10 gap-5">
                      <Image src={neighbor.flag} alt={`${neighbor.country} flag`} width={35} height={30} className="object-contain rounded-4xl"/>
                      <h1 className="text-2xl font-bold my-3">{neighbor.country}</h1>
                    </div>
                    <Propertys propertys={neighbor.propertys}/>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
