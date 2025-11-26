import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import Image from "next/image";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

interface UserProps {
    user: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        emailVerified: boolean;
        name: string;
        image?: string | null;
    }
}

const User = ({ user }: UserProps) => {
    return ( 
        <div>
            <Popover>
                <PopoverTrigger asChild>
                    <div className="flex items-center gap-2 cursor-pointer">
                        <Avatar>
                            <AvatarImage src={user.image? user.image : "/person.png" } alt="user image" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <p className="md:text-base text-sm">{user.name}</p>    
                    </div>
                </PopoverTrigger>
                <PopoverContent className="w-80 ">
                    <Link href="/hosting" className="flex items-center justify-center gap-2 hover:bg-gray-300/50 p-3">
                        <Image src="/house.png" width={30} height={30} alt="house"/>
                        <p>Host your own property</p>
                    </Link>
                    <Link href="/hosting/my-listings" className="flex items-center justify-center gap-2 hover:bg-gray-300/50 p-3">
                        <Image src="/listing.png" width={30} height={30} alt="listing"/>
                        <p>My listings</p>
                    </Link>
                    <Link href="/my-reservations" className="flex items-center justify-center gap-2 hover:bg-gray-300/50 p-3">
                        <Image src="/booking.png" width={30} height={30} alt="booking"/>
                        <p>My reservations</p>
                    </Link>
                    <div className="flex items-center justify-center gap-2 hover:bg-gray-300/50 p-3 cursor-pointer" onClick={async() => await authClient.signOut({
                        fetchOptions: {
                            onSuccess: async() => {
                                window.location.reload();
                            }
                        }
                    })}>
                        <Image src="/logout.png" width={30} height={30} alt="logout"/>
                        <p>Log out</p>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
}
 
export default User;