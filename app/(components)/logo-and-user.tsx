import { useSession } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import User from "./user";

const LogoAndUser = () => {
    const { data: session } = useSession();
    const user = session?.user;

    return ( 
        <div className="flex justify-between mb-3 md:px-20 gap-5 bg-[#F7F7F7] py-7 px-20">
                <Link href="/">
                    <Image src="/logo.png" width={150} height={500} alt="logo"/>
                </Link>
                {user ? (
                    <User user={user}/>
                ) : (
                    <Link href="/sign-in" className="hover:bg-gray-300/50 p-3 rounded-4xl flex items-center gap-3">
                        Log in into your account
                    </Link>
                )}
            </div>
     );
}
 
export default LogoAndUser;