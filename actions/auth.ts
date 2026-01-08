'use server';

import { login, logout } from '@/lib/auth';
import { redirect } from 'next/navigation';

export async function loginAction(prevState: any, formData: FormData) {
    const success = await login(formData);
    if (success) {
        redirect('/admin');
    } else {
        return { error: 'Credenciales inválidas' };
    }
}

export async function logoutAction() {
    await logout();
    redirect('/admin/login');
}
