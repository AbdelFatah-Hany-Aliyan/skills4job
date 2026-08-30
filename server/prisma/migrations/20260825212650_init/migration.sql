/*
  Warnings:

  - The primary key for the `Roles` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `Roles` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `Roles` table. All the data in the column will be lost.
  - You are about to drop the `Users` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `createdAt` to the `Roles` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `Roles` table without a default value. This is not possible if the table is not empty.
  - The required column `roleId` was added to the `Roles` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `roleName` to the `Roles` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Users" DROP CONSTRAINT "Users_roleId_fkey";

-- AlterTable
ALTER TABLE "Roles" DROP CONSTRAINT "Roles_pkey",
DROP COLUMN "id",
DROP COLUMN "role",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "roleId" TEXT NOT NULL,
ADD COLUMN     "roleName" TEXT NOT NULL,
ADD CONSTRAINT "Roles_pkey" PRIMARY KEY ("roleId");

-- DropTable
DROP TABLE "Users";

-- CreateTable
CREATE TABLE "JobType" (
    "jobTypeId" TEXT NOT NULL,
    "typeName" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "JobType_pkey" PRIMARY KEY ("jobTypeId")
);

-- CreateTable
CREATE TABLE "Location" (
    "locationsId" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "address" TEXT,
    "latitude" INTEGER,
    "longitude" INTEGER,

    CONSTRAINT "Location_pkey" PRIMARY KEY ("locationsId")
);

-- CreateTable
CREATE TABLE "JobSeekerProfile" (
    "jobSeekerProfileId" TEXT NOT NULL,
    "headline" TEXT NOT NULL,
    "professionalSummary" TEXT NOT NULL,
    "yearsOfExpreience" INTEGER NOT NULL,
    "openToWork" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "preferredJobTypeId" TEXT,
    "preferredLocationId" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "JobSeekerProfile_pkey" PRIMARY KEY ("jobSeekerProfileId")
);

-- CreateTable
CREATE TABLE "User" (
    "userId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phoneInt" INTEGER NOT NULL,
    "password" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "verified" BOOLEAN NOT NULL,
    "access" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "EducationRecord" (
    "educationId" TEXT NOT NULL,
    "institutionName" TEXT NOT NULL,
    "degreeName" TEXT NOT NULL,
    "fieldOfStudy" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "grade" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "jobSeekerProfileId" TEXT,

    CONSTRAINT "EducationRecord_pkey" PRIMARY KEY ("educationId")
);

-- CreateTable
CREATE TABLE "Resume" (
    "resumeId" TEXT NOT NULL,
    "resumeName" TEXT NOT NULL,
    "isDefault" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "jobSeekerProfileId" TEXT,

    CONSTRAINT "Resume_pkey" PRIMARY KEY ("resumeId")
);

-- CreateTable
CREATE TABLE "NotificationTemplates" (
    "NotificationTemplatesId" TEXT NOT NULL,
    "templateCode" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "bodyTemplate" TEXT NOT NULL,
    "languageCode" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL,

    CONSTRAINT "NotificationTemplates_pkey" PRIMARY KEY ("NotificationTemplatesId")
);

-- CreateTable
CREATE TABLE "WorkExperience" (
    "WorkExperienceId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "jobTitle" TEXT NOT NULL,
    "employmentType" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "isCurrent" BOOLEAN NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "jobSeekerProfileId" TEXT,

    CONSTRAINT "WorkExperience_pkey" PRIMARY KEY ("WorkExperienceId")
);

-- CreateTable
CREATE TABLE "Permissions" (
    "permissionId" TEXT NOT NULL,
    "permissionName" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Permissions_pkey" PRIMARY KEY ("permissionId")
);

-- CreateTable
CREATE TABLE "ProfessionalInterests" (
    "interestId" TEXT NOT NULL,
    "interestName" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "ProfessionalInterests_pkey" PRIMARY KEY ("interestId")
);

-- CreateIndex
CREATE UNIQUE INDEX "JobSeekerProfile_userId_key" ON "JobSeekerProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_phoneInt_key" ON "User"("phoneInt");

-- AddForeignKey
ALTER TABLE "JobSeekerProfile" ADD CONSTRAINT "JobSeekerProfile_preferredJobTypeId_fkey" FOREIGN KEY ("preferredJobTypeId") REFERENCES "JobType"("jobTypeId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobSeekerProfile" ADD CONSTRAINT "JobSeekerProfile_preferredLocationId_fkey" FOREIGN KEY ("preferredLocationId") REFERENCES "Location"("locationsId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobSeekerProfile" ADD CONSTRAINT "JobSeekerProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EducationRecord" ADD CONSTRAINT "EducationRecord_jobSeekerProfileId_fkey" FOREIGN KEY ("jobSeekerProfileId") REFERENCES "JobSeekerProfile"("jobSeekerProfileId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Resume" ADD CONSTRAINT "Resume_jobSeekerProfileId_fkey" FOREIGN KEY ("jobSeekerProfileId") REFERENCES "JobSeekerProfile"("jobSeekerProfileId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkExperience" ADD CONSTRAINT "WorkExperience_jobSeekerProfileId_fkey" FOREIGN KEY ("jobSeekerProfileId") REFERENCES "JobSeekerProfile"("jobSeekerProfileId") ON DELETE SET NULL ON UPDATE CASCADE;
