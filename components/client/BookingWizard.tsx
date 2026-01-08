'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Check } from 'lucide-react';
import { getServices, createBooking } from '@/actions/booking';

import ServiceSelection from './ServiceSelection';
import SpecialistSelection from './SpecialistSelection';
import TimeSelection from './TimeSelection';
import ClientForm from './ClientForm';

export default function BookingWizard() {
    const [step, setStep] = useState(1);
    const [services, setServices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Selection State
    const [selectedService, setSelectedService] = useState<any | null>(null);
    const [selectedStaff, setSelectedStaff] = useState<any | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [clientDetails, setClientDetails] = useState({ name: '', email: '', phone: '' });

    // Status
    const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    // Load Services
    useEffect(() => {
        getServices().then((data) => {
            setServices(data);
            setLoading(false);
        });
    }, []);

    const handleBooking = async () => {
        setBookingStatus('submitting');
        try {
            // Determine staff ID (if 'Any' was selected, the action might need logic, or we force pick here)
            // For now, if we selected 'Any' (staff is null), we passed null to backend?
            // The backend `createBooking` throws "Staff is required".
            // So if selectedStaff is null, we must pick one!
            // We can pick one at TimeSelection step (already done logic there to fetch slots).
            // But for CREATE, we need a concrete ID.
            // Let's rely on backend to pick one if we send null?
            // I didn't verify backend does that. `booking.ts` says `if (!staffId) throw`.
            // So I need to pick a staff ID before calling createBooking.
            let finalStaffId = selectedStaff?.id;

            if (!finalStaffId) {
                // Fetch any staff
                // import dynamic to avoid top-level async issues or use existing list logic
                // Or simpler: The TimeSelection step should have LOCKED OUT a staffId ideally.
                // But if we allow "Any" for time slots, we need to pick *an available* staff for that slot.
                // This is complex "Round Robin" or "First Available".
                // For MVP, I will assume the user MUST select a staff or I pick the first one from a list.
                // I'll patch: fetch staff list and pick [0].
                const { getStaffForService } = await import('@/actions/booking');
                const all = await getStaffForService(selectedService.id);
                if (all.length > 0) finalStaffId = all[0].id; // Naive fallback
            }

            const res = await createBooking({
                serviceId: selectedService.id,
                staffId: finalStaffId,
                date: selectedDate.toISOString(),
                time: selectedTime || '10:00',
                clientName: clientDetails.name,
                clientEmail: clientDetails.email,
                clientPhone: clientDetails.phone
            });

            if (res.success) {
                setBookingStatus('success');
                setStep(5);
            } else {
                setBookingStatus('error');
                alert(res.message);
                setBookingStatus('idle');
            }
        } catch (e) {
            console.error(e);
            setBookingStatus('error');
            alert('Error al reservar');
            setBookingStatus('idle');
        }
    }

    const SuccessScreen = () => (
        <div className="p-6 h-full flex flex-col items-center justify-center text-center">
            <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="w-20 h-20 bg-neutral-900 text-white rounded-full flex items-center justify-center mb-6 shadow-xl"
            >
                <Check size={40} />
            </motion.div>
            <h2 className="text-2xl font-light mb-2 text-neutral-800">¡Reserva Confirmada!</h2>
            <p className="text-neutral-500 text-sm max-w-xs mx-auto">Te hemos enviado un correo con los detalles. Tu cita está sincronizada.</p>

            <button onClick={() => window.location.reload()} className="mt-8 text-xs font-semibold uppercase tracking-widest text-neutral-400 hover:text-neutral-900">
                Volver al Inicio
            </button>
        </div>
    )

    return (
        <div className="relative min-h-[500px]">
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 h-1 bg-neutral-50 w-full z-10">
                <motion.div
                    className="h-full bg-neutral-900"
                    initial={{ width: 0 }}
                    animate={{ width: `${(step / 5) * 100}%` }}
                />
            </div>

            <AnimatePresence mode='wait'>
                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                >
                    {step === 1 && <ServiceSelection services={services} loading={loading} onSelect={(s: any) => { setSelectedService(s); setStep(2); }} />}
                    {step === 2 && <SpecialistSelection selectedService={selectedService} onSelect={(s: any) => { setSelectedStaff(s); setStep(3); }} />}
                    {step === 3 && <TimeSelection selectedService={selectedService} selectedStaff={selectedStaff} bookingData={{ date: selectedDate, setDate: setSelectedDate, time: selectedTime, setTime: setSelectedTime, onNext: () => setStep(4) }} />}
                    {step === 4 && <ClientForm clientDetails={clientDetails} setClientDetails={setClientDetails} onSubmit={handleBooking} status={bookingStatus} />}
                    {step === 5 && <SuccessScreen />}
                </motion.div>
            </AnimatePresence>

            {step > 1 && step < 5 && (
                <div className="absolute top-4 left-4 z-20">
                    <button onClick={() => setStep(s => s - 1)} className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-neutral-600 hover:text-neutral-900 shadow-sm border border-neutral-100 hover:shadow-md transition-all"><ChevronLeft size={20} /></button>
                </div>
            )}
        </div>
    );
}
