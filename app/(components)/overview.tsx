import { Button } from "@/components/ui/button";
import { sidebarPage } from "../hosting/page";

interface OverviewProps {
    handleChangePage: (page: sidebarPage) => void;
}

const Overview = ({ handleChangePage }: OverviewProps) => {
    return ( 
        <div className="flex flex-col m-auto justify-center md:gap-10 p-10">
            <div className="flex md:flex-row flex-col justify-center items-center gap-5 md:gap-30 mb-5 md:mt-0">
                <h2 className="md:text-4xl font-bold text-3xl">It's easy to get <br/>started on Airbnb</h2>
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-2">
                        <h3 className="text-2xl font-bold">1 Tell out about your place</h3>
                        <p className="ml-5 text-neutral-700 md:text-lg text-sm">Share some basic info, like where is it and how many guests can stay.</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-2xl font-bold">2 Make it stand out</h3>
                        <p className="ml-5 text-neutral-700 md:text-lg text-sm">Add 5 or more photos plus a title and description.</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-2xl font-bold">3 Finish up and publish</h3>
                        <p className="ml-5 text-neutral-700 md:text-lg text-sm">Choose a starting price, verify a few details, then publish your listing.</p>
                    </div>
                </div>
            </div>
            <Button variant="continue" size="lg" onClick={() => handleChangePage("Category")}>Continue</Button>
             
        </div>
     );
}
 
export default Overview;