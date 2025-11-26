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
import { cancelReservation } from "@/prisma/reservation";
import { useState } from "react";

interface CancelReservationProps {
    reservationId: string;
    propertyId: string;
}

const CancelReservation = ({ reservationId, propertyId }: CancelReservationProps) => {
    const [isLoading, setIsLoading] = useState(false);

    async function handleCancelReservation() {
        setIsLoading(true)
        try {
            await cancelReservation(reservationId, propertyId);
            setIsLoading(false);
            window.location.reload();
        } catch (error) {
            console.log(error);
            setIsLoading(false);
        }
    }

    return ( 
        <div>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline" className="border-red-400 text-red-400 hover:text-red-400 hover:bg-white cursor-pointer">Cancel Reservation</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete reservation.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction asChild>
                        <Button onClick={() => handleCancelReservation()} disabled={isLoading}>I'm sure</Button>
                    </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

        </div>
     );
}
 
export default CancelReservation;