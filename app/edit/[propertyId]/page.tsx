"use client";

import { sidebarItems } from "@/utils/data";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import Overview from "@/app/(components)/overview";
import Category from "@/app/(components)/category";
import BedsAndRooms from "@/app/(components)/beds-and-rooms";
import Ameneties from "@/app/(components)/ameneties";
import TitleAndDescription from "@/app/(components)/title-and-description";
import Location from "@/app/(components)/location";
import Price from "@/app/(components)/price";
import Final from "@/app/(components)/finish";
import { getSingleProperty } from "@/prisma/property";
import EditPhotos from "@/app/(components)/edit.photos";

export type sidebarPage = "Overview" | "Category" | "Beds and Rooms" | "Ameneties" | "Photos" | "Title and Description"| "Location" | "Price" | "Confirm and Finish";

export interface PropertyAmenity {
  id: string;
  name: string;
  image: string;
}

const Edit = () => {
    const router = useRouter();
    const params = useParams();
    const propertyId = params.propertyId as string;
    const [currentPage, setCurrentPage] = useState<sidebarPage>("Overview");

    const [propertyCategory, setPropertyCategory] = useState<string>("");
    const [guestCount, setGuestCount] = useState<number>(1);
    const [propertyBedrooms, setPropertyBedrooms] = useState<number>(1);
    const [propertyBeds, setPropertyBeds] = useState<number>(1);
    const [ameneties, setAmeneties] = useState<PropertyAmenity[]>([]);
    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [price, setPrice] = useState<number | string>("");
    const [address, setAddress] = useState<string>("");
    const [city, setCity] = useState<string>("");
    const [country, setCountry] = useState("");
    const [files, setFiles] = useState<File[]>([]);
    const [images, setImages] = useState<string[]>([]);

    useEffect(() => {
    async function getProperty() {
        try {
            const property = await getSingleProperty(propertyId);
            if (property) {
                setPropertyCategory(property.category);
                setGuestCount(property.guestCount);
                setPropertyBedrooms(property.bedroomCount);
                setPropertyBeds(property.bedCount);
                setAmeneties(property.amenities);
                setTitle(property.title);
                setDescription(property.description);
                setPrice(property.pricePerNight);
                setAddress(property.address);
                setCity(property.city);
                setCountry(property.country);
                setImages(property.images)
            }
        } catch (error) {
        console.log(error);
        }
    }
        getProperty();
    }, [propertyId]);
    
    function handleChangePage(page: sidebarPage) {
        setCurrentPage(page);
    };

    return ( 
        <div className="flex flex-col w-full h-screen">
            <div className="flex mt-5 justify-around items-center">
                <Dialog>
                <DialogTrigger className="mt-3" asChild>
                    <Image src="/logo.png" width={150} height={150} alt="logo"/>
                </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                        <DialogTitle>Are you sure you want to leave this page?</DialogTitle>
                        <DialogDescription>
                            You will lose all your progress.
                        </DialogDescription>
                        <DialogFooter>
                            <Button variant="destructive" onClick={() => router.push("/")}>Confirm</Button>
                        </DialogFooter>
                        </DialogHeader>
                    </DialogContent>
                </Dialog>
                <Sheet>
                    <SheetTrigger className="sm:text-base md:text-xl border-2 border-neutral-500 p-3 text-center rounded-2xl shadow-2xs bg-white cursor-pointer">Open navigation</SheetTrigger>
                    <SheetContent side="left">
                        <SheetHeader>
                        <SheetTitle className="text-center text-2xl">Navigate here</SheetTitle>
                            <div className="flex flex-col mt-5 gap-5 max-h-[80%] overflow-y-scroll p-3 scrollbar-none text-center">
                                {sidebarItems.map((item) => (
                                    <div key={item.name} className={`flex flex-col items-center cursor-pointer rounded-2xl border-2  p-3 transform transition-all duration-200 ${item.name === currentPage ? "border-black scale-105" : "border-gray-300 scale-100"}`} onClick={() => handleChangePage(item.name as sidebarPage)}>
                                        <Image src={item.image} alt={item.name} height={50} width={30}/>
                                        <p className="text-sm">{item.name}</p>
                                    </div>
                                ))}
                            </div>
                        </SheetHeader>
                    </SheetContent>
                </Sheet>
            </div>
            {currentPage == "Overview" && (
                <Overview handleChangePage={handleChangePage}/>
            )}
             {currentPage == "Category" && (
                <Category handleChangePage={handleChangePage} propertyCategory={propertyCategory} setPropertyCategory={setPropertyCategory}/>
            )} 
             {currentPage == "Beds and Rooms" && (
                <BedsAndRooms handleChangePage={handleChangePage} guestCount={guestCount} setGuestCount={setGuestCount} propertyBedrooms={propertyBedrooms} setPropertyBedrooms={setPropertyBedrooms} propertyBeds={propertyBeds} setPropertyBeds={setPropertyBeds}/>
            )} 
             {currentPage == "Ameneties" && (
                <Ameneties handleChangePage={handleChangePage} propertyAmenities={ameneties} setAmenities={setAmeneties}/>
            )} 
             {currentPage == "Photos" && (
                <EditPhotos handleChangePage={handleChangePage} files={files} setFiles={setFiles} images={images} setImages={setImages} propertyId={propertyId}/>
            )} 
             {currentPage == "Title and Description" && (
                <TitleAndDescription handleChangePage={handleChangePage} title={title} setTitle={setTitle} description={description} setDescription={setDescription}/>
            )}
            {currentPage == "Location" && (
                <Location handleChangePage={handleChangePage} address={address} setAddress={setAddress} city={city} setCity={setCity} country={country} setCountry={setCountry}/>
            )}  
             {currentPage == "Price" && (
                <Price handleChangePage={handleChangePage} price={price} setPrice={setPrice}/>
            )}
            {currentPage == "Confirm and Finish" && (
                <Final propertyCategory={propertyCategory} guestCount={guestCount} propertyBedrooms={propertyBedrooms} propertyBeds={propertyBeds} ameneties={ameneties} title={title} description={description} price={price} address={address} city={city} country={country} files={files} text="Update your property" propertyId={propertyId} images={images}/>
            )}      
        </div>
    );
}
 
export default Edit;