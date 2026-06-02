-- CreateEnum
CREATE TYPE "public"."SaleDocumentType" AS ENUM ('INVOICE', 'RECEIPT');

-- CreateTable
CREATE TABLE "public"."sale_documents" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "saleId" TEXT NOT NULL,
    "seriesId" TEXT NOT NULL,
    "documentType" "public"."SaleDocumentType" NOT NULL,
    "documentNumber" TEXT NOT NULL,
    "subtotal" DOUBLE PRECISION NOT NULL,
    "tax" DOUBLE PRECISION NOT NULL,
    "total" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sale_documents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "sale_documents_saleId_key" ON "public"."sale_documents"("saleId");

-- CreateIndex
CREATE UNIQUE INDEX "sale_documents_documentNumber_key" ON "public"."sale_documents"("documentNumber");

-- AddForeignKey
ALTER TABLE "public"."sale_documents" ADD CONSTRAINT "sale_documents_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."sale_documents" ADD CONSTRAINT "sale_documents_saleId_fkey" FOREIGN KEY ("saleId") REFERENCES "public"."Sale"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."sale_documents" ADD CONSTRAINT "sale_documents_seriesId_fkey" FOREIGN KEY ("seriesId") REFERENCES "public"."document_series"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
