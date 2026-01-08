'use client';
import { useState, useEffect } from 'react';
import { getStaffForService } from '@/actions/booking';

export default function SpecialistSelection({ selectedService, onSelect }: any) {
    const [staff, setStaff] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getStaffForService(selectedService?.id).then((data) => {
            setStaff(data);
            setLoading(false);
        });
    }, [selectedService]);

    if (loading) return <div className="p-6 text-center text-sm text-neutral-400">Cargando especialistas...</div>;

    return (
        <div className="p-6 space-y-4">
            <h2 className="text-xl font-light">Elige un Especialista</h2>
            <div className="grid grid-cols-2 gap-3">
                <div onClick={() => onSelect(null)} className="p-4 rounded-xl border border-neutral-200 text-center cursor-pointer hover:bg-neutral-50 transition-colors">
                    <div className="w-10 h-10 bg-neutral-100 rounded-full mx-auto mb-2 flex items-center justify-center text-xs text-neutral-400">?</div>
                    <p className="font-medium text-sm">Cualquiera</p>
                    <p className="text-[10px] text-neutral-400 mt-1">Máxima disponibilidad</p>
                </div>
                {staff.map(s => (
                    <div key={s.id} onClick={() => onSelect(s)} className="p-4 rounded-xl border border-neutral-200 text-center cursor-pointer hover:bg-neutral-50 transition-colors">
                        <div className="w-10 h-10 bg-neutral-800 text-white rounded-full mx-auto mb-2 flex items-center justify-center text-xs font-bold">
                            {s.name.charAt(0)}
                        </div>
                        <p className="font-medium text-sm">{s.name}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
