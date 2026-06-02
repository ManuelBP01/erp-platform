import { Module } from '@nestjs/common';

import { AuthModule } from './auth/auth.module';

import { PrismaModule } from './prisma/prisma.module';

import { RolesModule } from './roles/roles.module';

import { UsersModule } from './users/users.module';
import { CompaniesModule } from './companies/companies.module';
import { BranchesModule } from './branches/branches.module';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';
import { InventoryModule } from './inventory/inventory.module';
import { WarehousesModule } from './warehouses/warehouses.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { CustomersModule } from './customers/customers.module';
import { PurchasesModule } from './purchases/purchases.module';
import { StocksModule } from './stocks/stocks.module';
import { SalesModule } from './sales/sales.module';
import { KardexModule } from './kardex/kardex.module';
import { TransfersModule } from './transfers/transfers.module';
import { CashRegistersModule } from './cash-registers/cash-registers.module';
import { ReportsModule } from './reports/reports.module';
import { PaymentsModule } from './payments/payments.module';
import { DocumentSeriesModule } from './document-series/document-series.module';
import { SaleDocumentsModule } from './sale-documents/sale-documents.module';
import { AccountsReceivableModule } from './accounts-receivable/accounts-receivable.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    RolesModule,
    CompaniesModule,
    BranchesModule,
    CategoriesModule,
    ProductsModule,
    InventoryModule,
    WarehousesModule,
    SuppliersModule,
    CustomersModule,
    PurchasesModule,
    StocksModule,
    SalesModule,
    KardexModule,
    TransfersModule,
    CashRegistersModule,
    ReportsModule,
    PaymentsModule,
    DocumentSeriesModule,
    SaleDocumentsModule,
    AccountsReceivableModule,
  ],
})
export class AppModule {}
