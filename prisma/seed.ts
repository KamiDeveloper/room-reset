import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const tasks = [
        // Phase 1
        { title: "Preparar cajas: Basura / Donar / Otros", phase: 1, difficulty: 1, order: 1 },
        { title: "Aislar distracciones (Perro / Notificaciones)", phase: 1, difficulty: 1, order: 2 },

        // Phase 2
        { title: "Purga de basura y botellas vacías", phase: 2, difficulty: 2, order: 3 },
        { title: "Gestión de textiles (Lavadora / Armario)", phase: 2, difficulty: 2, order: 4 },
        { title: "Superficies a Cero (Escritorio vacío)", phase: 2, difficulty: 2, order: 5 },

        // Phase 3
        { title: "Optimización de Cables (Escritorio)", phase: 3, difficulty: 3, order: 6 },
        { title: "Doblado Vertical de Indumentaria", phase: 3, difficulty: 3, order: 7 },

        // Phase 4
        { title: "Sanitización de Ventanas y Marcos", phase: 4, difficulty: 3, order: 8 },
        { title: "Tratamiento de Suelo y Madera", phase: 4, difficulty: 3, order: 9 },
    ]

    for (const task of tasks) {
        await prisma.task.upsert({
            where: { id: task.order }, // Using order as ID conceptual placeholder if needed, but upsert needs unique. 
            // Actually, since we don't have unique constraint on title, createMany is better or just recreate.
            // But for upsert we need a unique field. ID is auto-inc.
            update: {},
            create: task,
        })
    }
}

// Since I can't easily upsert without unique key besides ID (which I don't control easily unless I force it),
// I will just delete all and create new for this seed.
async function mainRobust() {
    await prisma.task.deleteMany()

    const tasks = [
        // Phase 1
        { title: "Preparar cajas: Basura / Donar / Otros", phase: 1, difficulty: 1, order: 1 },
        { title: "Aislar distracciones (Perro / Notificaciones)", phase: 1, difficulty: 1, order: 2 },

        // Phase 2
        { title: "Purga de basura y botellas vacías", phase: 2, difficulty: 2, order: 3 },
        { title: "Gestión de textiles (Lavadora / Armario)", phase: 2, difficulty: 2, order: 4 },
        { title: "Superficies a Cero (Escritorio vacío)", phase: 2, difficulty: 2, order: 5 },

        // Phase 3
        { title: "Optimización de Cables (Escritorio)", phase: 3, difficulty: 3, order: 6 },
        { title: "Doblado Vertical de Indumentaria", phase: 3, difficulty: 3, order: 7 },

        // Phase 4
        { title: "Sanitización de Ventanas y Marcos", phase: 4, difficulty: 3, order: 8 },
        { title: "Tratamiento de Suelo y Madera", phase: 4, difficulty: 3, order: 9 },
    ]

    for (const task of tasks) {
        await prisma.task.create({ data: task })
    }
}

mainRobust()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
