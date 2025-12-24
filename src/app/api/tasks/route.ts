import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    const tasks = await prisma.task.findMany({
        orderBy: { order: 'asc' },
    })
    return NextResponse.json(tasks)
}
