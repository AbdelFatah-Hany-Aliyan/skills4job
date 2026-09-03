-- DropForeignKey
ALTER TABLE "UserRoles" DROP CONSTRAINT "UserRoles_assignedById_fkey";

-- AlterTable
ALTER TABLE "UserRoles" ALTER COLUMN "assignedAt" SET DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "assignedById" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "UserRoles" ADD CONSTRAINT "UserRoles_assignedById_fkey" FOREIGN KEY ("assignedById") REFERENCES "User"("userId") ON DELETE SET NULL ON UPDATE CASCADE;
