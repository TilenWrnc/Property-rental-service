import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

interface ImageCarouselProps {
    files?: File[];
    images?: string[];
}

const ImageCarousel = ({ files, images }: ImageCarouselProps) => {
    return ( 
        <Carousel className="w-[90%] m-auto h-96">
            {files && files.length > 0  &&  (
                <CarouselContent>
                    {files.map((file, index) => (
                        <CarouselItem key={index} className="flex justify-center items-center w-full h-96">
                            <Image
                            src={URL.createObjectURL(file)}
                            width={800}
                            height={400}
                            alt={file.name}
                            className="object-cover w-full h-full rounded-lg"
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
            )}
            {images && images.length > 0 && (
                <CarouselContent>
                    {images.map((image, index) => (
                        <CarouselItem key={index} className="flex justify-center items-center w-full h-96">
                            <Image
                            src={image}
                            width={800}
                            height={400}
                            alt={`Property image ${index}`}
                            className="object-cover w-full h-full rounded-lg"
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
            )}   
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
     );
}
 
export default ImageCarousel;