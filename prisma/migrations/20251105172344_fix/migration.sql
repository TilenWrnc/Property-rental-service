/*
  Warnings:

  - You are about to drop the column `bedroomCound` on the `Property` table. All the data in the column will be lost.
  - Added the required column `bedroomCount` to the `Property` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Property" DROP COLUMN "bedroomCound",
ADD COLUMN     "bedroomCount" INTEGER NOT NULL;
