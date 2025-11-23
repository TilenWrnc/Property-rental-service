import { Button } from "@/components/ui/button";
import listingCategory from "@/utils/data";
import Image from "next/image";
import { sidebarPage } from "../hosting/page";

interface CategoryProps {
    handleChangePage: (page: sidebarPage) => void;
    propertyCategory: string;
    setPropertyCategory: React.Dispatch<React.SetStateAction<string>>;
}

const Category = ({ handleChangePage, propertyCategory, setPropertyCategory }: CategoryProps) => {

    function handleChangeCategorty(categoryName: string) {
        setPropertyCategory(categoryName)
    }

    return ( 
        <div className="flex flex-col m-auto p-10">
            <h1 className="text-4xl font-bold text-center mb-10">Which of these best describes your place?</h1>
            <div className="grid md:grid-cols-3 grid-cols-2 max-w-[900px] m-auto gap-10 mb-5">
                {listingCategory.map((category) => (
                    <div key={category.name} className={`flex items-center justify-center flex-col rounded-xl border-3 p-3 gap-3 bg-white transform transition-all duration-200 ${category.name === propertyCategory ? "border-3 border-black scale-105 " : "border-gray-300 scale-100"}`} onClick={() => handleChangeCategorty(category.name as string)}>
                        <Image src={category.image} width={50} height={50} alt={category.name}/>
                        <h2 className="text-lg">{category.name}</h2>
                    </div>
                ))}
            </div>
            <Button variant="continue" size="lg" onClick={() => handleChangePage("Beds and Rooms")}>Continue</Button>
        </div>
     );
}
 
export default Category;