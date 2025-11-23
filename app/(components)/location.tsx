import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sidebarPage } from "../hosting/page";
import { Button } from "@/components/ui/button";
import CountryPicker from "./country-picker";

interface LocationProps {
    handleChangePage: (page: sidebarPage) => void;
    address: string;
    setAddress: React.Dispatch<React.SetStateAction<string>>;
    city: string;
    setCity: React.Dispatch<React.SetStateAction<string>>;
    country: string;
    setCountry: React.Dispatch<React.SetStateAction<string>>;
}

const Location = ({ handleChangePage, address, setAddress, city, setCity, country, setCountry }: LocationProps) => {
    return ( 
        <div className="flex flex-col m-auto mt-[10%] text-center p-10">
            <h1 className="text-3xl font-bold mb-3">Set your address</h1>
            <p className="text-neutral-600 mb-3">Your address is only shared with guests after they made a reservation</p>
            <div className="flex flex-col gap-5 mb-5">
                <div className="flex flex-col gap-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" type="text" value={address} onChange={(e) => setAddress(e.target.value)}/>
                </div>
                <div className="flex flex-col gap-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" type="text" value={city} onChange={(e) => setCity(e.target.value)}/>
                </div>
                <CountryPicker value={country} setValue={setCountry}/>
            </div>
            <Button variant="continue" size="lg" onClick={() => handleChangePage("Confirm and Finish")} className="mb-20">Continue</Button>
        </div>
     );
}
 
export default Location;