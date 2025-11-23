/*
  Warnings:

  - Made the column `title` on table `Property` required. This step will fail if there are existing NULL values in that column.
  - Made the column `description` on table `Property` required. This step will fail if there are existing NULL values in that column.
  - Made the column `pricePerNight` on table `Property` required. This step will fail if there are existing NULL values in that column.
  - Made the column `guestCount` on table `Property` required. This step will fail if there are existing NULL values in that column.
  - Made the column `bedroomCound` on table `Property` required. This step will fail if there are existing NULL values in that column.
  - Made the column `bedCount` on table `Property` required. This step will fail if there are existing NULL values in that column.
  - Made the column `country` on table `Property` required. This step will fail if there are existing NULL values in that column.
  - Made the column `city` on table `Property` required. This step will fail if there are existing NULL values in that column.
  - Made the column `address` on table `Property` required. This step will fail if there are existing NULL values in that column.
  - Made the column `category` on table `Property` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Property" ALTER COLUMN "title" SET NOT NULL,
ALTER COLUMN "description" SET NOT NULL,
ALTER COLUMN "pricePerNight" SET NOT NULL,
ALTER COLUMN "guestCount" SET NOT NULL,
ALTER COLUMN "bedroomCound" SET NOT NULL,
ALTER COLUMN "bedCount" SET NOT NULL,
ALTER COLUMN "country" SET NOT NULL,
ALTER COLUMN "city" SET NOT NULL,
ALTER COLUMN "address" SET NOT NULL,
ALTER COLUMN "category" SET NOT NULL;
