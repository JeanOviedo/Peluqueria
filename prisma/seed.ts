const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding database...')

    // Clean existing (optional, for idempotency)
    // await prisma.appointment.deleteMany()
    // await prisma.service.deleteMany()
    // await prisma.staff.deleteMany()

    // Upsert Services to avoid duplicates
    const services = [
        { name: 'Corte de Cabello', duration: 45, buffer: 10, price: 25.00 },
        { name: 'Manicure Premium', duration: 60, buffer: 15, price: 40.00 },
        { name: 'Masaje Relajante', duration: 90, buffer: 20, price: 80.00 },
    ]

    for (const s of services) {
        const existing = await prisma.service.findFirst({ where: { name: s.name } })
        if (!existing) {
            await prisma.service.create({ data: s })
        }
    }

    // Upsert Staff
    const staffMembers = [
        {
            name: 'Maria Estilista',
            email: 'maria@example.com',
            role: 'SPECIALIST',
            googleCalendarId: 'maria.demo@gmail.com'
        },
        {
            name: 'Carlos Masajista',
            email: 'carlos@example.com',
            role: 'SPECIALIST',
            googleCalendarId: 'carlos.demo@gmail.com'
        }
    ]

    for (const st of staffMembers) {
        const existing = await prisma.staff.findUnique({ where: { email: st.email } })
        if (!existing) {
            await prisma.staff.create({ data: st })
        }
    }

    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
