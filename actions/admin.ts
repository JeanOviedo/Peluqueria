'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

// --- SERVICES ---

export async function getServices() {
    const services = await prisma.service.findMany({
        orderBy: { name: 'asc' }
    });
    // Serialize Decimals
    return services.map(s => ({
        ...s,
        price: Number(s.price)
    }));
}

export async function createService(formData: FormData) {
    const name = formData.get('name') as string;
    const duration = Number(formData.get('duration'));
    const price = Number(formData.get('price'));
    const buffer = Number(formData.get('buffer') || 0);

    await prisma.service.create({
        data: {
            name,
            duration,
            price,
            buffer
        }
    });
    revalidatePath('/admin/services');
    revalidatePath('/'); // Update client view too
}

export async function deleteService(id: string) {
    await prisma.service.delete({ where: { id } });
    revalidatePath('/admin/services');
}

// --- STAFF ---

export async function getStaff() {
    return await prisma.staff.findMany({
        orderBy: { name: 'asc' }
    });
}

export async function createStaff(formData: FormData) {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const googleId = formData.get('googleCalendarId') as string;

    await prisma.staff.create({
        data: {
            name,
            email,
            role: 'SPECIALIST',
            googleCalendarId: googleId || null
        }
    });
    revalidatePath('/admin/staff');
}

export async function deleteStaff(id: string) {
    await prisma.staff.delete({ where: { id } });
    revalidatePath('/admin/staff');
}

// --- APPOINTMENTS (Admin View) ---

export async function getAdminAppointments() {
    const appts = await prisma.appointment.findMany({
        include: {
            service: true,
            staff: true,
            client: true
        },
        orderBy: { startTime: 'desc' }
    });

    // Serialize Decimal in Service
    return appts.map(a => ({
        ...a,
        service: {
            ...a.service,
            price: Number(a.service.price)
        }
    }));
}
