import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
    const { id } = await request.json()

    const task = await prisma.task.findUnique({
        where: { id },
    })

    if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 })

    const updatedTask = await prisma.task.update({
        where: { id },
        data: { isCompleted: !task.isCompleted },
    })

    return NextResponse.json(updatedTask)
}
