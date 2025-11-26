"use client"

import { Button } from "@/components/ui/button";
import { PropertyAmenity } from "../hosting/page";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useState } from "react";
import { createProperty, updateProperty } from "@/prisma/property";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import ImageCarousel from "./image-carousel";
import { Loader } from "lucide-react";


interface FinalProps {
    propertyCategory: string;
    guestCount: number;
    propertyBedrooms: number;
    propertyBeds: number;
    ameneties: PropertyAmenity[];
    title: string;
    description: string;
    price: number | string;
    address: string;
    city: string;
    country: string;
    files: File[];
    text: string;
    propertyId?: string;
    images?: string[];
}

const Final = ({ propertyCategory, guestCount, propertyBedrooms, propertyBeds, ameneties, title, description, price, address, city, country, files, text, propertyId, images }: FinalProps) => {
    const router = useRouter();

    const [errorMsg, setErrorMsg] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const { data: session } = useSession();

    const user = session?.user;

    if (!user) {
        return;
    }

    if (!propertyId && text == "Update your property") {
        return (
            <Loader className="animate-spin"/>
        )
    }
    
    async function handleUpdateProperty() {
        setLoading(true);
        let isImagesEmpty = false;
        if (files.length === 0 && images?.length === 0) {
            isImagesEmpty = true;
        }
        
        if (propertyCategory === null || title === "" || description === "" || price === "" || address === "" || address === "" || country === "" || isImagesEmpty) {
            setErrorMsg("!! Make sure you have set your property, title, description, pictures, price, address, city, country !!");
            setLoading(false);
            return;
        } else {
            try {
                if (images) {
                    let imageUrls: string[] = images;
                    if (files.length > 0) {
                        const formData = new FormData();
                        files.forEach((file) => formData.append("file", file));
    
                        const res = await fetch("/api/upload", {
                            method: "POST",
                            body: formData,
                        });
    
                        const data = await res.json();
                        imageUrls = [...imageUrls,...data.urls]; 
                    }
    
                    await updateProperty(propertyCategory, guestCount, propertyBedrooms, propertyBeds, ameneties, title, description, Number(price), address, city, country, propertyId!, imageUrls);
                    router.push("/");

                }
            } catch (error) {
                console.log(error)
            }
        }
        setLoading(false);
    };
    
    async function handleCreateProperty() {
        setLoading(true);
        if (propertyCategory === null || title === "" || description === "" || price === "" || address === "" || address === "" || country === "" || files.length === 0) {
            setErrorMsg("!! Make sure you have set your property, title, description, pictures, price, address, city, country !!");
            setLoading(false);
            return;
        } else {
            try {
                let imageUrls: string[] = [];
                if (files.length > 0) {
                    const formData = new FormData();
                    files.forEach((file) => formData.append("file", file));

                    const res = await fetch("/api/upload", {
                        method: "POST",
                        body: formData,
                    });

                    const data = await res.json();
                    imageUrls = data.urls; 
                }

                await createProperty(propertyCategory, guestCount, propertyBedrooms, propertyBeds, ameneties, title, description, Number(price), address, city, country, user!.id, imageUrls);
                router.push("/");
            } catch (error) {
                console.log(error)
            }
        }
        setLoading(false);
    };

    return (
            <div className="w-full p-10 border-1 border-neutral-400 max-w-[900px] bg-white rounded-4xl shadow-2xl max-h-[70%] overflow-y-scroll scrollbar-none m-auto">
                <div>
                    <div>
                        <div className="flex justify-center mb-3 items-center">
                            <Image src="/location.png" height={30} width={30} alt="location"/>
                            <h2 className="font-normal">{address}</h2>
                        </div>

                        {files.length > 0 ? (
                            <ImageCarousel files={files}/>
                        ) : (
                            <div className="min-h-50"></div>
                        )}


                        <div className="lg:flex flex-row justify-center gap-30 mt-5 px-10 mb-2">
                            <div className="flex gap-1 justify-center mt-2 md:text-xl text-neutral-700 font-medium">
                                {propertyCategory && (
                                    <h1>{propertyCategory}</h1>
                                )}
                                <p>In</p>
                                {city && (
                                    <h1>{city}</h1>
                                )}
                                <p>,</p>
                                {country && (
                                    <h1>{country}</h1>
                                )}
                            </div>
                            <div className="flex justify-center items-center gap-1 mt-2 md:text-xl text-neutral-700 font-medium">
                                {guestCount && (
                                    <h1 className="flex justify-center gap-1">{guestCount} <span className="text-neutral-500">guests </span>|</h1>
                                )}
                                {propertyBedrooms && (
                                    <h1 className="flex justify-center gap-1">{propertyBedrooms} <span className="text-neutral-500">bedrooms </span>|</h1>
                                )}
                                {propertyBeds && (
                                    <h1 className="flex justify-center gap-1">{propertyBeds} <span className="text-neutral-500">beds </span></h1>
                                )}
                            </div>
                        </div>
                        <Separator className="bg-neutral-700"/>
                    </div>
                    <div className="min-h-[200px]">
                        {title && (
                            <h1 className="text-center mt-2 text-xl lg:text-3xl md:text-2xl font-bold text-neutral-700 break-words">{title.toUpperCase()}</h1>
                        )}
                        {description && (
                            <p className="font-medium px-10 mt-3 text-neutral-600 mb-3 text-sm md:text-base">{description}</p>
                        )}
                    </div>
                        <Separator className="bg-neutral-700"/>
                    <div className="flex flex-col justify-between mt-5 min-h-[200px]">
                        {price && (
                            <h1 className="text-center lg:text-4xl text-3xl md:text-2xl font-bold">€ {price} <span className="font-normal">/ night</span></h1>
                        )}
                        <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 break-words text-center gap-2 mt-5">
                            {ameneties.map((amenity) => (
                                <div key={amenity.name} className="flex flex-col justify-center items-center border-1 border-neutral-400 py-3 rounded-2xl shadow-md gap-1">
                                    <Image src={amenity.image} height={30} width={30} alt="location"/>
                                    <p>{amenity.name}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-5 my-5">
                    <Button className="max-w-[900px] " variant="continue" size="lg" onClick={() => {
                        if (text == "Update your property") {
                            handleUpdateProperty();
                        } else {
                            handleCreateProperty();
                        };
                    }} disabled={loading}>{text}</Button>
                    <p className="text-red-500">{errorMsg}</p>
                </div>
            </div> 
     );
}
 
export default Final;