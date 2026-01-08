import { getStaff, createStaff, deleteStaff } from '@/actions/admin';
import { Trash2, UserPlus, Mail, Calendar } from 'lucide-react';

export default async function StaffPage() {
    const staff = await getStaff();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-light text-neutral-800">Equipo</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Form */}
                <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm h-fit">
                    <h3 className="text-lg font-medium mb-4 flex items-center gap-2"><UserPlus size={18} /> Nuevo Especialista</h3>
                    <form action={createStaff} className="space-y-4">
                        <div>
                            <label className="text-xs text-neutral-400 font-medium ml-1">NOMBRE COMPLETO</label>
                            <input name="name" required placeholder="Ej. Ana Gomez" className="w-full p-3 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white" />
                        </div>
                        <div>
                            <label className="text-xs text-neutral-400 font-medium ml-1">EMAIL</label>
                            <input name="email" type="email" required placeholder="ana@ejemplo.com" className="w-full p-3 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white" />
                        </div>
                        <div>
                            <label className="text-xs text-neutral-400 font-medium ml-1">GOOGLE CALENDAR ID</label>
                            <input name="googleCalendarId" type="email" placeholder="ana.calendar@gmail.com" className="w-full p-3 bg-neutral-50 rounded-xl outline-none focus:ring-1 focus:ring-neutral-800 transition-shadow border-transparent border focus:bg-white" />
                            <p className="text-[10px] text-neutral-400 ml-1 mt-1">El email del calendario donde se crearán los eventos</p>
                        </div>
                        <button type="submit" className="w-full py-3 bg-neutral-900 text-white rounded-xl font-medium mt-2 hover:bg-black transition-all">
                            Registrar Miembro
                        </button>
                    </form>
                </div>

                {/* List */}
                <div className="space-y-3">
                    {staff.length === 0 && <p className="text-neutral-400 italic">No hay miembros en el equipo.</p>}
                    {staff.map((s) => (
                        <div key={s.id} className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm flex justify-between items-center group">
                            <div>
                                <h4 className="font-medium text-neutral-900 flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center text-xs font-bold text-neutral-500">
                                        {s.name.charAt(0)}
                                    </div>
                                    {s.name}
                                </h4>
                                <div className="flex flex-col gap-1 mt-2">
                                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                                        <Mail size={12} /> {s.email}
                                    </div>
                                    {s.googleCalendarId && (
                                        <div className="flex items-center gap-2 text-xs text-neutral-400">
                                            <Calendar size={12} /> {s.googleCalendarId}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <form action={deleteStaff.bind(null, s.id)}>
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
