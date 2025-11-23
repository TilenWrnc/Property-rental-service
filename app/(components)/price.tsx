"use client"

import { Button } from "@/components/ui/button";
import { sidebarPage } from "../hosting/page";

interface PriceProps {
    handleChangePage: (page: sidebarPage) => void;
    price: number |string;
    setPrice: React.Dispatch<React.SetStateAction<number | string>>;
}

const Price = ({ handleChangePage, price, setPrice }: PriceProps) => {

    function handleNumberChange(e: React.ChangeEvent<HTMLInputElement>) {
        let value = e.target.value.replace(/[^0-9]/g, "");
  
        if (value.length > 5) {
            value = value.slice(0, 5);
        }

        setPrice(Number(value))
    }

    return ( 
        <form className="flex flex-col m-auto mt-50 text-center p-10">
            <h1 className="font-bold text-2xl md:text-4xl mb-5">Now, set a your base price per night</h1>
            <div className="flex justify-center gap-5 items-center mb-5">
                <p className="text-3xl md:text-6xl font-bold">€</p>
                <input
                    type="number"
                    min={1}
                    max={99999}
                    className="text-3xl md:text-6xl font-bold text-center w-48 h-20 border-none outline-none focus:ring-0 bg-gray-200 rounded-md
                                [appearance:textfield]
                                [&::-webkit-outer-spin-button]:appearance-none 
                                [&::-webkit-inner-spin-button]:appearance-none 
                                overflow-x-auto whitespace-nowrap"
                    style={{ direction: "rtl" }}
                    value={price}
                    onChange={(e) => handleNumberChange(e)}
                    placeholder="0"
                    autoFocus
                />
            </div>
            <Button variant="continue" size="lg" onClick={() => handleChangePage("Location")}>Continue</Button>
        </form>
     );
}
 
export default Price;