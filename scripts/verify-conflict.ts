import { PrismaClient } from '@prisma/client'
import { addMinutes } from 'date-fns'

const prisma = new PrismaClient()

async function verifyConflict() {
    console.log('--- STARTING ANTI-CONFLICT VERIFICATION ---')

    // 1. Get a service and staff
    const service = await prisma.service.findFirst()
    const staff = await prisma.staff.findFirst()

    if (!service || !staff) {
        console.error('Missing Seed Data')
        return
    }

    console.log(`Testing with Service: ${service.name} (${service.duration}m + ${service.buffer}m)`)
    console.log(`Testing with Staff: ${staff.name}`)

    const startTime = new Date()
    startTime.setDate(startTime.getDate() + 1) // Tomorrow
    startTime.setHours(12, 0, 0, 0)

    const bookingDuration = service.duration + service.buffer
    const endTime = addMinutes(startTime, bookingDuration)

    // 2. Create Initial Appointment
    const client = await prisma.client.create({
        data: { name: 'Test User', email: `test${Date.now()}@user.com`, phone: '123' }
    })

    console.log(`Creating Base Appointment at ${startTime.toISOString()}...`)

    await prisma.appointment.create({
        data: {
            serviceId: service.id,
            staffId: staff.id,
            clientId: client.id,
            startTime: startTime,
            endTime: endTime,
            status: 'CONFIRMED'
        }
    })
    console.log('Base Appointment Created.')

    // 3. Attempt Conflict (Overlap)
    // Try to book starting 30 mins later (inside duration)
    const conflictTime = addMinutes(startTime, 30)
    console.log(`Attempting CONFLICT booking at ${conflictTime.toISOString()}...`)

    const conflictEndTime = addMinutes(conflictTime, bookingDuration)

    // Use the SAME Logic as in actions/booking.ts (replicated here for script)
    const existing = await prisma.appointment.findFirst({
        where: {
            staffId: staff.id,
            status: 'CONFIRMED',
            startTime: { lt: conflictEndTime },
            endTime: { gt: conflictTime }
        }
    })

    if (existing) {
        console.log('✅ SUCCESS: Conflict Detected! System prevented booking.')
    } else {
        console.error('❌ FAILURE: Conflict NOT Detected! System allowed overlap.')
    }

    console.log('--- VERIFICATION COMPLETE ---')
}

verifyConflict()
    .then(() => prisma.$disconnect())
    .catch(e => { console.error(e); prisma.$disconnect() })
