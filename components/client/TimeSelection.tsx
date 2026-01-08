'use client';
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { getAvailableSlots, getStaffForService } from '@/actions/booking';
import clsx from 'clsx';

export default function TimeSelection({ selectedService, selectedStaff, bookingData }: any) {
    const { date, setDate, setTime, onNext } = bookingData;
    const [slots, setSlots] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchSlots = async () => {
            setLoading(true);
            let targetStaffId = selectedStaff?.id;

            // If "Any" staff selected, pick one (simplified logic for now)
            if (!targetStaffId) {
                const all = await getStaffForService();
                if (all.length > 0) targetStaffId = all[0].id;
            }

            if (targetStaffId && selectedService) {
                const s = await getAvailableSlots(date.toISOString(), selectedService.id, targetStaffId);
                setSlots(s);
            }
            setLoading(false);
        };
        fetchSlots();
    }, [date, selectedService, selectedStaff]);

    // Generate next 7 days
    const days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return d;
    });

    return (
        <div className="p-6 h-full flex flex-col">
            <h2 className="text-xl font-light mb-4 text-neutral-800">Horario</h2>

            {/* Date Scroller */}
            <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
                {days.map((d, i) => {
                    const isSelected = d.toDateString() === date.toDateString();
                    return (
                        <button key={i} onClick={() => setDate(d)} className={clsx("flex-shrink-0 w-14 h-18 py-3 rounded-2xl flex flex-col items-center justify-center border transition-all duration-300", isSelected ? "bg-neutral-800 text-white border-neutral-800 shadow-lg scale-105" : "border-neutral-100 text-neutral-400 bg-white")}>
                            <span className="text-[10px] uppercase tracking-wider mb-1">{format(d, 'EEE', { locale: es })}</span>
                            <span className="text-lg font-bold">{format(d, 'd')}</span>
                        </button>
                    )
                })}
            </div>

            <h3 className="text-sm font-medium text-neutral-400 mt-4 mb-3 uppercase tracking-wider">Disponibilidad</h3>

            <div className="flex-1 overflow-y-auto grid grid-cols-3 gap-3 content-start pr-1 custom-scrollbar">
                {loading ? (
                    <div className="col-span-3 py-10 text-center text-sm text-neutral-300 animate-pulse">Buscando huecos...</div>
                ) : slots.length === 0 ? (
                    <div className="col-span-3 py-10 text-center text-sm text-neutral-400 bg-neutral-50 rounded-xl border border-dashed border-neutral-200">
                        No hay citas este día
                    </div>
                ) : (
                    slots.map(slot => {
                        const timeStr = format(new Date(slot), 'HH:mm');
                        return (
                            <button key={slot} onClick={() => { setTime(timeStr); onNext(); }} className="py-3 px-2 rounded-xl border border-neutral-100 bg-white hover:border-neutral-800 hover:bg-neutral-900 hover:text-white text-sm font-medium transition-all shadow-sm">
                                {timeStr}
                            </button>
                        )
                    })
                )}
            </div>
        </div>
    )
}
