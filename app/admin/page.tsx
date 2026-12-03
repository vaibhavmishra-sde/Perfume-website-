import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';
import AdminPanel from '@/components/AdminPanel';

export default async function AdminPage() { if (!await requireAdmin()) redirect('/account'); return <AdminPanel />; }
