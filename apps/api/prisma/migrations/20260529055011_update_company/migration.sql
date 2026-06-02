-- AlterTable
ALTER TABLE "public"."Company" ADD COLUMN     "currency" TEXT NOT NULL DEFAULT 'PEN',
ADD COLUMN     "timezone" TEXT NOT NULL DEFAULT 'America/Lima';
