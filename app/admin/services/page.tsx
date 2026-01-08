import { getServices, createService, deleteService } from '@/actions/admin';
import { Trash2, Plus } from 'lucide-react';

export default async function ServicesPage() {
    const services = await getServices();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-light text-neutral-800">Servicios</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Form */}
                <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm h-fit">
                    <h3 className="text-lg font-medium mb-4 flex items-center gap-2"><Plus size={18} /> Nuevo Servicio</h3>
                    <form action={createService} className="space-y-4">
                        <div>
                            <label className="text-xs text-neutral-400 font-medium ml-1">NOMBRE DEL SERVICIO</label>
                            <input name="name" required placeholder="Ej. Corte Premium" className="w-full p-3 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white" />
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="text-xs text-neutral-400 font-medium ml-1">PRECIO ($)</label>
                                <input name="price" type="number" step="0.01" required placeholder="0.00" className="w-full p-3 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white" />
                            </div>
                            <div className="flex-1">
                                <label className="text-xs text-neutral-400 font-medium ml-1">DURACIÓN (MIN)</label>
                                <input name="duration" type="number" required placeholder="60" className="w-full p-3 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white" />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs text-neutral-400 font-medium ml-1">BUFFER (MIN)</label>
                            <input name="buffer" type="number" placeholder="10" className="w-full p-3 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white" />
                            <p className="text-[10px] text-neutral-400 ml-1 mt-1">Tiempo de limpieza despues del servicio</p>
                        </div>
                        <button type="submit" className="w-full py-3 bg-neutral-900 text-white rounded-xl font-medium mt-2 hover:bg-black transition-all">
                            Crear Servicio
                        </button>
                    </form>
                </div>

                {/* List */}
                <div className="space-y-3">
                    {services.length === 0 && <p className="text-neutral-400 italic">No hay servicios registrados.</p>}
                    {services.map((s) => (
                        <div key={s.id} className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm flex justify-between items-center group">
                            <div>
                                <h4 className="font-medium text-neutral-900">{s.name}</h4>
                                <div className="flex gap-3 text-xs text-neutral-500 mt-1">
                                    <span>${s.price}</span>
                                    <span>•</span>
                                    <span>{s.duration} min (+{s.buffer})</span>
                                </div>
                            </div>
                            <form action={deleteService.bind(null, s.id)}>
                                <button className="p-2 text-neutral-300 hover:text-red-500 transition-colors">
                                    <Trash2 size={18} />
                                </button>
                            </form>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
