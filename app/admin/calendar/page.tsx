import { getAdminAppointments } from '@/actions/admin';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar as CalendarIcon, Clock, User, Scissors } from 'lucide-react';

export default async function CalendarPage() {
    const appointments = await getAdminAppointments();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-light text-neutral-800">Calendario de Citas</h2>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden">
                {appointments.length === 0 ? (
                    <div className="p-12 text-center text-neutral-400">
                        <CalendarIcon size={48} className="mx-auto mb-4 opacity-20" />
                        <p>No hay citas programadas.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-neutral-100">
                        {appointments.map((appt) => (
                            <div key={appt.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between hover:bg-neutral-50 transition-colors">
                                <div className="flex gap-4">
                                    <div className="flex flex-col items-center justify-center w-16 h-16 bg-neutral-100 rounded-xl text-neutral-600">
                                        <span className="text-xs uppercase font-bold">{format(new Date(appt.startTime), 'MMM', { locale: es })}</span>
                                        <span className="text-2xl font-light">{format(new Date(appt.startTime), 'd')}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-lg text-neutral-900 flex items-center gap-2">
                                            {appt.client.name}
                                        </h4>
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-neutral-500">
                                            <div className="flex items-center gap-1">
                                                <Clock size={14} />
                                                {format(new Date(appt.startTime), 'HH:mm')} - {format(new Date(appt.endTime), 'HH:mm')}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Scissors size={14} />
                                                {appt.service.name}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <User size={14} />
                                                {appt.staff.name}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 md:mt-0 flex items-center justify-end">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium tracking-wide ${appt.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                                            appt.status === 'CANCELLED' ? 'bg-red-100 text-red-700' : 'bg-neutral-100 text-neutral-500'
                                        }`}>
                                        {appt.status === 'CONFIRMED' ? 'CONFIRMADA' : appt.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
