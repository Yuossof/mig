/*
  Warnings:

  - You are about to drop the column `country` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `message` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `utmCampaign` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `utmContent` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `utmMedium` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `utmSource` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `utmTerm` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the `Page` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Section` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `serviceType` to the `Lead` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ServiceType" AS ENUM ('COURSE_BOOKING', 'OSD_EXAM');

-- DropForeignKey
ALTER TABLE "Lead" DROP CONSTRAINT "Lead_pageId_fkey";

-- DropForeignKey
ALTER TABLE "Section" DROP CONSTRAINT "Section_pageId_fkey";

-- DropIndex
DROP INDEX "Lead_pageId_idx";

-- AlterTable
ALTER TABLE "Lead" DROP COLUMN "country",
DROP COLUMN "email",
DROP COLUMN "message",
DROP COLUMN "pageId",
DROP COLUMN "utmCampaign",
DROP COLUMN "utmContent",
DROP COLUMN "utmMedium",
DROP COLUMN "utmSource",
DROP COLUMN "utmTerm",
ADD COLUMN     "serviceType" "ServiceType" NOT NULL;

-- DropTable
DROP TABLE "Page";

-- DropTable
DROP TABLE "Section";

-- DropEnum
DROP TYPE "PageStatus";

-- DropEnum
DROP TYPE "SectionType";

-- CreateIndex
CREATE INDEX "Lead_serviceType_idx" ON "Lead"("serviceType");
