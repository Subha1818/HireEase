-- CreateEnum
CREATE TYPE "ProviderType" AS ENUM ('DRIVER', 'MAID');

-- CreateEnum
CREATE TYPE "RateUnit" AS ENUM ('HOUR', 'DAY', 'MONTH');

-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

-- CreateTable
CREATE TABLE "ProviderProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "ProviderType" NOT NULL,
    "headline" TEXT NOT NULL,
    "bio" TEXT NOT NULL,
    "experienceYears" INTEGER NOT NULL,
    "rateAmount" INTEGER NOT NULL,
    "rateUnit" "RateUnit" NOT NULL,
    "city" TEXT NOT NULL,
    "locality" TEXT NOT NULL,
    "languages" TEXT[],
    "availableDays" TEXT[],
    "availableFrom" TEXT NOT NULL,
    "availableTo" TEXT NOT NULL,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "licenseType" TEXT,
    "vehicleTypes" TEXT[],
    "transmission" TEXT[],
    "services" TEXT[],
    "liveIn" BOOLEAN,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'PENDING',
    "idDocumentUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProviderProfile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ProviderProfile_userId_key" ON "ProviderProfile"("userId");

-- CreateIndex
CREATE INDEX "ProviderProfile_type_city_idx" ON "ProviderProfile"("type", "city");

-- AddForeignKey
ALTER TABLE "ProviderProfile" ADD CONSTRAINT "ProviderProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

