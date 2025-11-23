import Link from "next/link";
import { Listing } from "../(main)/page";
import Image from "next/image";

interface PropertysProps {
    propertys: Listing[];
}

const Propertys = ({ propertys }: PropertysProps) => {
    return ( 
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-7 gap-4 px-10 ml-10">
          {propertys?.map((property) => (
            <Link href={`/details/${property.id}`} className="rounded-4xl shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-center items-center bg-[#F7F7F7] h-fit" key={property.id}>
              <Image className="w-full h-[170px] bg-amber-100 text-center rounded-4xl mb-3 object-cover" src={property.images[0]} alt="propert image" height={170} width={800}/>
                 
              <div className="text-center break-words pb-3">
                  <h2 className="text-sm font-semibold">{property.title}</h2>
                  <p className="text-neutral-600 text-xs">{property.guestCount} guests - {property.bedroomCount} bedroms</p>
                  <p className="text-sm">{property.pricePerNight} $ / per night</p>
                  <p className="text-xs text-neutral-600">{property.city ? `${property.city}, ${property.country}` : property.country}</p>
              </div>
            </Link>
          ))}
      </div>
     );
}
 
export default Propertys;