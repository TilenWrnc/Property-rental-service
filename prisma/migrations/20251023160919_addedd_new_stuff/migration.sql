-- CreateTable
CREATE TABLE "Property" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "pricePerNight" INTEGER NOT NULL,
    "guestCount" INTEGER NOT NULL,
    "bedroomCound" INTEGER NOT NULL,
    "bedCount" INTEGER NOT NULL,
    "country" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "ameneties" TEXT[],
    "images" TEXT[],
    "unavailableDates" TIMESTAMP(3)[],

    CONSTRAINT "Property_pkey" PRIMARY KEY ("id")
);
