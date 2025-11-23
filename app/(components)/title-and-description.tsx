import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { sidebarPage } from "../hosting/page";

interface TitleAndDescriptionProps {
    handleChangePage: (page: sidebarPage) => void;
    title: string;
    setTitle: React.Dispatch<React.SetStateAction<string>>;
    description: string;
    setDescription: React.Dispatch<React.SetStateAction<string>>;
}

const TitleAndDescription = ({ handleChangePage, title, setTitle, description, setDescription }: TitleAndDescriptionProps) => {
    return ( 
        <form className="flex flex-col m-auto text-center p-10">
            <h1 className="font-bold text-2xl md:text-4xl mb-5">Now, let's give your casa particular a title and a description</h1>
            <p className="text-sm md:text-xl text-neutral-700 my-5">Short titles work best. Have fun with it.</p>
            <Input type="text" minLength={5} maxLength={40}  value={title} onChange={(e) => setTitle(e.target.value)} className="h-[80px] bg-white border-black" required autoFocus/>
            <p className="text-sm md:text-xl text-neutral-700 my-5">Share what makes your place special..</p>
            <Textarea className="min-h-[200px] bg-white border-black mb-5" value={description} onChange={(e) => setDescription(e.target.value)}/>
            <Button variant="continue" size="lg" onClick={() => handleChangePage("Price")}>Continue</Button>
        </form>
    );
}
 
export default TitleAndDescription;