import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const company = await prisma.company.upsert({
    where: {
      id: 'demo-company-id',
    },
    update: {},
    create: {
      id: 'demo-company-id',
      name: 'Demo Company',
    },
  });

  const roles = [
    {
      name: 'OWNER',
      description: 'Owner role',
    },
    {
      name: 'ADMIN',
      description: 'Admin role',
    },
    {
      name: 'MANAGER',
      description: 'Manager role',
    },
    {
      name: 'CASHIER',
      description: 'Cashier role',
    },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: {
        name_companyId: {
          name: role.name,
          companyId: company.id,
        },
      },
      update: {},
      create: {
        name: role.name,
        description: role.description,
        companyId: company.id,
      },
    });
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
