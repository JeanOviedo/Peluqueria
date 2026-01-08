'use client';

import { ChevronRight } from 'lucide-react';

export default function ServiceSelection({ services, onSelect, loading }: any) {
    if (loading) {
        return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-6 w-6 border-b-2 border-neutral-800"></div></div>
    }

    return (
        <div className="space-y-4 p-6">
            <h2 className="text-xl font-light text-neutral-800 mb-6">Selecciona un Servicio</h2>
            <div className="space-y-3">
                {services.map((s: any) => (
                    <div
                        key={s.id}
                        onClick={() => onSelect(s)}
                        className="p-4 rounded-xl border border-neutral-100 hover:border-neutral-300 bg-neutral-50/50 hover:bg-white transition-all cursor-pointer flex justify-between items-center group"
                    >
                        <div>
                            <h3 className="font-medium text-neutral-800 group-hover:text-black">{s.name}</h3>
                            <p className="text-sm text-neutral-500">{s.duration} min • ${s.price}</p>
                        </div>
                        <ChevronRight className="text-neutral-300 group-hover:text-neutral-800 transition-colors" size={20} />
                    </div>
                ))}
            </div>
        </div>
    );
}
