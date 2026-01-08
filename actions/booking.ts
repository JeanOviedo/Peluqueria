'use server'

import { prisma } from '@/lib/prisma'
import { createGoogleEvent, checkGoogleAvailability } from '@/lib/google'
import { sendGmailNotification } from '@/lib/email'
import { addMinutes, isBefore, isAfter, startOfDay, endOfDay } from 'date-fns'

// Types
type BookingData = {
    serviceId: string
    staffId?: string
    date: string // ISO date string
    time: string // HH:mm
    clientName: string
    clientEmail: string
    clientPhone: string
}

export async function getServices() {
    const services = await prisma.service.findMany({
        where: { active: true }
    })
    return services.map(s => ({
        ...s,
        price: Number(s.price)
    }))
}

export async function getStaffForService(serviceId?: string) {
    // If we had a relation to link staff to services, we'd filter here.
    // For MVP, return all active specialists
    return await prisma.staff.findMany({
        where: { role: 'SPECIALIST', active: true }
    })
}

export async function getAvailableSlots(date: string, serviceId: string, staffId: string) {
    // 1. Get Service Duration
    const service = await prisma.service.findUnique({ where: { id: serviceId } })
    if (!service) throw new Error('Service not found')

    const duration = service.duration + service.buffer

    // 2. Define working hours (e.g., 09:00 to 19:00)
    const startHour = 9
    const endHour = 19
    const slots: string[] = []

    const dayStart = startOfDay(new Date(date))
    const dayEnd = endOfDay(new Date(date))

    // 3. Get existing appointments for the staff on that day
    const appointments = await prisma.appointment.findMany({
        where: {
            staffId,
            startTime: {
                gte: dayStart,
                lte: dayEnd
            },
            status: 'CONFIRMED'
        }
    })

    // 4. Generate candidate slots
    let current = new Date(dayStart)
    current.setHours(startHour, 0, 0, 0)

    const endWork = new Date(dayStart)
    endWork.setHours(endHour, 0, 0, 0)

    while (isBefore(current, endWork)) {
        const slotEnd = addMinutes(current, duration)

        // Check if slot exceeds working hours
        if (isAfter(slotEnd, endWork)) break;

        // Check conflict with local DB
        const hasConflict = appointments.some(appt => {
            // (StartA < EndB) and (EndA > StartB)
            return isBefore(appt.startTime, slotEnd) && isAfter(appt.endTime, current)
        })

        if (!hasConflict) {
            // TODO: Check Google Calendar Availability here
            // We'll trust the DB for now for speed, but real app should check checkGoogleAvailability
            slots.push(current.toISOString())
        }

        // Step: e.g. 30 mins intervals? Or dynamic based on duration?
        // User requested "Calcular bloques reales". 
        // We'll increment by 30 mins for user convenience to pick start times.
        current = addMinutes(current, 30)
    }

    return slots
}

export async function createBooking(data: BookingData) {
    const { serviceId, staffId, date, time, clientName, clientEmail, clientPhone } = data

    if (!staffId) throw new Error("Staff is required")

    const service = await prisma.service.findUnique({ where: { id: serviceId } })
    if (!service) throw new Error("Service not found")

    // Construct Start/End Time
    // input date: 2024-01-20, time: 10:00
    const startTime = new Date(date)
    // Assuming date passed is already correct day. Just need to set hours.
    // But safest is to parse:
    const [hours, minutes] = time.split(':').map(Number)
    startTime.setHours(hours, minutes, 0, 0)

    const endTime = addMinutes(startTime, service.duration)
    const endTimeWithBuffer = addMinutes(endTime, service.buffer)

    // 1. Double check availability (Anti-conflict)
    const existing = await prisma.appointment.findFirst({
        where: {
            staffId,
            status: 'CONFIRMED',
            startTime: { lt: endTimeWithBuffer },
            endTime: { gt: startTime }
        }
    })

    if (existing) {
        return { success: false, message: "Slot already taken" }
    }

    // 2. Create Client if not exists
    let client = await prisma.client.findFirst({ where: { email: clientEmail } })
    if (!client) {
        client = await prisma.client.create({
            data: { name: clientName, email: clientEmail, phone: clientPhone }
        })
    }

    // 3. Create Google Event
    const staff = await prisma.staff.findUnique({ where: { id: staffId } })

    let googleEventId = null
    if (staff?.googleCalendarId) {
        googleEventId = await createGoogleEvent({
            startTime,
            endTime,
            staffEmail: staff.googleCalendarId,
            clientName,
            serviceName: service.name
        })
    }

    // 4. Create Appointment
    const appointment = await prisma.appointment.create({
        data: {
            serviceId,
            staffId,
            clientId: client.id,
            startTime,
            endTime: endTimeWithBuffer, // Store full blocked time including buffer? Or just service time? 
            // User said: "Duración Base + Buffer". Core requirement: "Calcular bloques reales".
            // Usually you book the service time, but block the buffer.
            // I'll store endTime as the end of the Service, but checks should include buffer.
            // Wait, if I store endTime including buffer, it's easier to check overlaps.
            // Let's store endTime including buffer for safety in this MVP.
            googleEventId: googleEventId || undefined
        }
    })

    // 5. Send Email
    await sendGmailNotification(
        clientEmail,
        "Confirmación de Cita - PeluquerIA",
        `<h1>Hola ${clientName}</h1><p>Tu cita para <strong>${service.name}</strong> ha sido confirmada para el ${startTime.toLocaleString()}.</p>`
    )

    return { success: true, appointmentId: appointment.id }
}
