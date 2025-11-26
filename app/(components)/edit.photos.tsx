"use client";

import { ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { sidebarPage } from "../hosting/page";
import path from "path";
import { deleteImage } from "@/prisma/property";

interface EditPhotosProps {
  handleChangePage: (page: sidebarPage) => void;
  files: File[];
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
  images: string[];
  setImages: React.Dispatch<React.SetStateAction<string[]>>;
  propertyId: string;
}

const EditPhotos = ({ handleChangePage, files, setFiles, images, setImages, propertyId }: EditPhotosProps) => {

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newFiles = e.target.files ? Array.from(e.target.files) : [];
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const handleRemove = async(index: number, text: string, imageUrl?: string) => {
    if (text === "files") {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    } else {
        if (imageUrl) {
            await deleteImage(imageUrl, propertyId);
        }
        
        setImages((prev) => prev.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="flex flex-col m-auto mt-10 text-center">
      <h1 className="font-bold md:text-4xl text-2xl mb-3">
        Add some photos for your property
      </h1>
      <p className="md:text-xl text-sm text-neutral-500 my-5">
        You'll need 3 photos to get started.
      </p>

      <Input type="file" multiple onChange={handleFileChange} className="mb-5" disabled={files.length >= 3}/>
    
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
            
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
           {images.map((image, index) => (
                <div key={index} className="relative">
                    <Image
                    src={image}
                    alt="property.image"
                    width={200}
                    height={150}
                    className="rounded-xl object-cover w-full h-40"
                    />
                    <Button
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => handleRemove(index, "images", image)}
                    >
                    Remove
                    </Button>
                </div>
            ))}
          {files.map((file, index) => (
            <div key={index} className="relative">
              <Image
                src={URL.createObjectURL(file)}
                alt={file.name}
                width={200}
                height={150}
                className="rounded-xl object-cover w-full h-40"
              />
              <Button
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2"
                onClick={() => handleRemove(index, "files")}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>

      <Button
        variant="continue"
        size="lg"
        onClick={() => handleChangePage("Title and Description")}
      >
        Continue
      </Button>
    </div>
  );
};

export default EditPhotos;
