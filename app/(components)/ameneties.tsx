import { amenities } from "@/utils/data";
import Image from "next/image";
import {  PropertyAmenity, sidebarPage } from "../hosting/page";
import { Button } from "@/components/ui/button";

interface AmenetiesProps {
    handleChangePage: (page: sidebarPage) => void;
    propertyAmenities: PropertyAmenity[];
    setAmenities: React.Dispatch<React.SetStateAction<PropertyAmenity[]>>;
}

const Ameneties = ({handleChangePage, propertyAmenities, setAmenities }: AmenetiesProps) => {
    function handleToggleAmenity(amenityName: PropertyAmenity) {
        if (propertyAmenities.includes(amenityName)) {
            setAmenities(propertyAmenities.filter(amenity => amenity !== amenityName))
        } else {
            setAmenities([...propertyAmenities, amenityName])
        }
    };

    return ( 
        <div className="flex flex-col m-auto text-center p-10">
            <h1 className="font-bold md:text-4xl text-2xl mb-5">Tell guests what your place has to offer</h1>
            <h3 className="md:text-xl text-sm font-semibold my-5">What about these guest favorites?</h3>
            <div className="grid md:grid-cols-3 grid-cols-2 max-w-[700px] m-auto gap-5">
                {amenities.general.map((amenity) => (
                    <div key={amenity.name} className={`flex items-center justify-center flex-col rounded-xl border-3 p-3 gap-3 bg-white transform transition-all duration-200 ${propertyAmenities.some(a => a.name === amenity.name) ? "border-3 border-black scale-105 " : "border-gray-300 scale-100"}`} onClick={() => handleToggleAmenity(amenity as PropertyAmenity)}>
                        <Image src={amenity.image} width={30} height={30} alt={amenity.name}/>
                        <h2 className="md:text-lg text-sm">{amenity.name}</h2>
                    </div>
                ))}
            </div>
            <h3 className="md:text-xl text-sm font-semibold my-5">Do you have any standout amenities?</h3>
            <div className="grid md:grid-cols-3 grid-cols-2 max-w-[700px] m-auto gap-5">
                {amenities.special.map((amenity) => (
                    <div key={amenity.name} className={`flex items-center justify-center flex-col rounded-xl border-3 p-3 gap-3 bg-white transform transition-all duration-200 ${propertyAmenities.some(a => a.name === amenity.name) ? "border-3 border-black scale-105 " : "border-gray-300 scale-100"}`} onClick={() => handleToggleAmenity(amenity as PropertyAmenity)}>
                        <Image src={amenity.image} width={30} height={30} alt={amenity.name}/>
                        <h2 className="md:text-lg text-sm">{amenity.name}</h2>
                    </div>
                ))}
            </div>
            <h3 className="md:text-xl text-sm font-semibold my-5">Do you have any of these safety items?</h3>
            <div className="grid md:grid-cols-3 grid-cols-2 max-w-[700px] m-auto gap-5 mb-5">
                {amenities.safety.map((amenity) => (
                    <div key={amenity.name} className={`flex items-center justify-center flex-col rounded-xl border-3 p-3 gap-3 bg-white transform transition-all duration-200 ${propertyAmenities.some(a => a.name === amenity.name) ? "border-3 border-black scale-105 " : "border-gray-300 scale-100"}`} onClick={() => handleToggleAmenity(amenity as PropertyAmenity)}>
                        <Image src={amenity.image} width={30} height={30} alt={amenity.name}/>
                        <h2 className="md:text-lg text-sm">{amenity.name}</h2>
                    </div>
                ))}
            </div>
            <Button variant="continue" size="lg" onClick={() => handleChangePage("Photos")} className="mb-20">Continue</Button>
        </div>
    );
}
 
export default Ameneties;