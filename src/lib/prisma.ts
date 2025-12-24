import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

import path from 'path'

export const prisma = globalForPrisma.prisma || new PrismaClient({
    datasources: {
        db: {
            url: 'file:' + path.join(process.cwd(), 'prisma', 'dev.db'),
        },
    },
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
