import { Controller, Get, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { appConfig } from './config/app.config';
import { databaseConfig } from './config/database.config';
import { AuthModule } from './modules/auth/auth.module';
import { AuditModule } from './modules/audit/audit.module';
import { ReportModule } from './modules/report/report.module';
import { WithdrawModule } from './modules/withdraw/withdraw.module';
import { RefundModule } from './modules/refund/refund.module';
import { PurchaseModule } from './modules/purchase/purchase.module';
import { SupplierModule } from './modules/supplier/supplier.module';
import { CustomerModule } from './modules/customer/customer.module';
import { PaymentModule } from './modules/payment/payment.module';
import { TransactionModule } from './modules/transaction/transaction.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { CategoryModule } from './modules/category/category.module';
import { ProductModule } from './modules/product/product.module';
import { BranchModule } from './modules/branch/branch.module';
import { RoleModule } from './modules/role/role.module';
import { UserModule } from './modules/user/user.module';

@Controller()
class AppController {
  @Get()
  getRoot() {
    return 'Hello World!';
  }
}

const isDatabaseEnabled =
  (process.env.NODE_ENV ?? 'development') !== 'test' &&
  Boolean(process.env.DB_HOST) &&
  Boolean(process.env.DB_USER) &&
  Boolean(process.env.DB_NAME);

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig],
    }),
    ...(isDatabaseEnabled
      ? [
          TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
              type: 'mysql',
              host: configService.get<string>('database.host'),
              port: configService.get<number>('database.port') ?? 3306,
              username: configService.get<string>('database.username'),
              password: configService.get<string>('database.password'),
              database: configService.get<string>('database.database'),
              synchronize:
                configService.get<boolean>('database.synchronize') ?? false,
              autoLoadEntities: true,
            }),
          }),
        ]
      : []),
    AuthModule,
    UserModule,
    RoleModule,
    BranchModule,
    ProductModule,
    CategoryModule,
    InventoryModule,
    TransactionModule,
    PaymentModule,
    CustomerModule,
    SupplierModule,
    PurchaseModule,
    RefundModule,
    WithdrawModule,
    ReportModule,
    AuditModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
