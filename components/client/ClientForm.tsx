'use client';
import { useState } from 'react';

export default function ClientForm({ clientDetails, setClientDetails, onSubmit, status }: any) {
    const isValid = clientDetails.name && clientDetails.email && clientDetails.phone;

    return (
        <div className="p-6 space-y-4">
            <h2 className="text-xl font-light text-neutral-800">Tus Datos</h2>
            <div className="space-y-3">
                <div>
                    <label className="text-xs text-neutral-400 font-medium ml-1">NOMBRE COMPLETO</label>
                    <input placeholder="Ej. Maria Perez" className="w-full p-4 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white"
                        value={clientDetails.name} onChange={e => setClientDetails({ ...clientDetails, name: e.target.value })} />
                </div>

                <div>
                    <label className="text-xs text-neutral-400 font-medium ml-1">CORREO ELECTRÓNICO</label>
                    <input placeholder="ejemplo@gmail.com" type="email" className="w-full p-4 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white"
                        value={clientDetails.email} onChange={e => setClientDetails({ ...clientDetails, email: e.target.value })} />
                </div>

                <div>
                    <label className="text-xs text-neutral-400 font-medium ml-1">TELÉFONO</label>
                    <input placeholder="+51 999 000 000" type="tel" className="w-full p-4 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white"
                        value={clientDetails.phone} onChange={e => setClientDetails({ ...clientDetails, phone: e.target.value })} />
                </div>
            </div>

            <button onClick={onSubmit} disabled={!isValid || status === 'submitting'} className="w-full py-4 bg-neutral-900 text-white rounded-xl font-medium mt-4 hover:bg-black transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-neutral-200">
                {status === 'submitting' ? 'Confirmando...' : 'Confirmar Reserva'}
            </button>
        </div>
    )
}
