"use client"

import { useSession } from "@/lib/auth-client";
import { deleteListing, getUserListings } from "@/prisma/property";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type MyListing = {
    id: string,
    images: string[];
    title: string,
    category: string,
    address: string,
    country: string
}

const MyListings = () => {
    const router = useRouter();
    const { data: session } = useSession()
    const user = session?.user;

    const [myListings, setMyListings] = useState<MyListing[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        async function handleGetUserListings() {
            try {
                if (!user) {
                    router.push("/")
                }

                const userLisitng = await getUserListings(user!.id);
                setMyListings(userLisitng);
                
            } catch (error) {
                console.log(error);
            }
        };

        handleGetUserListings();
    }, [])

    async function handleDeleteProperty(listingId: string) {
    setIsLoading(true);
    try {
        await deleteListing(listingId);
        setIsLoading(false);
        window.location.reload();
    } catch (error) {
        console.log(error);
        setIsLoading(false);
    }
    }

    return ( 
       <div className="flex flex-col items-center py-10 px-5 md:px-10 gap-10">
            <h1 className="text-2xl md:text-4xl font-bold">My listings</h1>

            {myListings.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
                {myListings.map((listing) => (
                    <div className=" gap-4 p-4 border-2 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200 bg-white" key={listing.id}>
                        <Link href={`/details/${listing.id}`} className="flex flex-col md:flex-row gap-4  items-center">
                            <Image src={listing.images[0]}alt="Property Image"height={180}width={250} className="object-cover rounded-xl w-full sm:w-48 h-40 flex-shrink-0"/>

                            <div className="flex flex-col justify-center text-center overflow-hidden w-full">
                                <p className="text-sm text-gray-500 truncate">{listing.category}</p>
                                <p className="text-lg font-semibold truncate">{listing.title}</p>
                                <p className="text-gray-600 text-sm line-clamp-2">
                                {listing.address}, {listing.country}
                                </p>
                            </div>
                        </Link>
                        <div className="w-full flex flex-col gap-2 mt-2">
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button className="w-full text-red-600 border-red-600 hover:text-red-600" variant="outline">Delete</Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure you want to delete this listing?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        You cannot undo your action.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction asChild>
                                        <Button disabled={isLoading} onClick={() => handleDeleteProperty(listing.id)}>Confirm</Button>
                                    </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                            <Button className="w-full" onClick={() => router.push(`/edit/${listing.id}`)}>Edit</Button>
                        </div>
                    </div>
                ))}
                </div>
            ) : (
                <p className="text-gray-500 ">You have no listings yet.</p>
            )}
        </div>
    );
}
 
export default MyListings;