import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { sidebarPage } from "../hosting/page";

interface BedsAndRoomsProps {
    handleChangePage: (page: sidebarPage) => void;
    guestCount: number;
    setGuestCount: React.Dispatch<React.SetStateAction<number>>
    propertyBedrooms: number;
    setPropertyBedrooms: React.Dispatch<React.SetStateAction<number>>
    propertyBeds:  number;
    setPropertyBeds: React.Dispatch<React.SetStateAction<number>>
};

const BedsAndRooms = ({ handleChangePage,guestCount, setGuestCount, propertyBedrooms, setPropertyBedrooms, propertyBeds, setPropertyBeds }: BedsAndRoomsProps) => {
    function handleNumberChange(e: React.ChangeEvent<HTMLInputElement>, typeOfInput: React.Dispatch<React.SetStateAction<number>>) {
        const value = e.target.value.replace(/[^0-9]/g, "");
        typeOfInput(value ? Number(value) : 1)
    }

    return ( 
        <div className="flex flex-col m-auto mt-50 p-10">
            <h1 className="md:text-4xl text-2xl font-bold mb-10 text-center">Share some basic about your place</h1>
            <form className="m-auto w-full relative mb-5">
                <div className="flex justify-between">
                    <p className="ml-10 text-lg">Guests</p>
                    <Input type="number" required min={1}  className="max-w-[150px] rounded-2xl" value={guestCount} onChange={(e) => handleNumberChange(e, setGuestCount)}/>
                </div>
                <Separator className="my-5"/>
                <div className="flex justify-between">
                    <p className="ml-10 text-lg">Bedrooms</p>
                    <Input type="number" required min={1}  className="max-w-[150px]" value={propertyBedrooms} onChange={(e) => handleNumberChange(e, setPropertyBedrooms)}/>
                </div>
                <Separator className="my-5"/>
                <div className="flex justify-between">
                    <p className="ml-10 text-lg">Beds</p>
                    <Input type="number" required min={1} className="max-w-[150px]" value={propertyBeds} onChange={(e) => handleNumberChange(e, setPropertyBeds)}/>
                </div>
            </form>
            <Button variant="continue" size="lg" onClick={() => handleChangePage("Ameneties")}>Continue</Button>
        </div>
     );
}
 
export default BedsAndRooms;