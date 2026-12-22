import { Car, ShieldCheck, UserRound, LifeBuoy, Loader2 } from 'lucide-react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { NotificationsProvider } from '@/context/NotificationsContext';
import { ToastProvider } from '@/components/Toast';
import AppHeader from '@/components/AppHeader';
import AuthScreen from '@/screens/AuthScreen';
import PassengerDashboard from '@/screens/PassengerDashboard';
import CaptainDashboard from '@/screens/CaptainDashboard';
import AdminDashboard from '@/screens/AdminDashboard';
import { OWNER_EMAIL } from '@/lib/types';

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gloss-soft flex items-center justify-center">
      <div className="text-center text-white">
        <div className="mx-auto w-20 h-20 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center border border-white/30 mb-4 shadow-gloss">
          <Car className="w-11 h-11 animate-pulse" />
        </div>
        <div className="flex items-center justify-center gap-2 font-bold">
          <Loader2 className="w-5 h-5 animate-spin" />
          جارِ التحميل...
        </div>
      </div>
    </div>
  );
}

function DashboardRouter() {
  const { session, profile, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  if (!session || !profile) {
    return (
      <div className="min-h-screen">
        <AuthScreen />
      </div>
    );
  }

  // Route by profile role. The owner email is always synced to admin server-side.
  const isAdmin =
    profile.role === 'admin' || session.user.email?.toLowerCase() === OWNER_EMAIL;

  let title = 'لوحة الراكب';
  let screen = <PassengerDashboard />;

  if (isAdmin) {
    title = 'لوحة تحكم المالك';
    screen = <AdminDashboard />;
  } else if (profile.role === 'captain') {
    title = 'لوحة الكابتن';
    screen = <CaptainDashboard />;
  }

  return (
    <div className="min-h-screen bg-[#f6f5fb]">
      <AppHeader title={title} />
      <main className="max-w-2xl mx-auto px-4 py-6">{screen}</main>
      <footer className="max-w-2xl mx-auto px-4 pb-8 text-center text-xs text-gray-400 font-semibold">
        {profile.role === 'captain' ? (
          <span className="inline-flex items-center gap-1.5">
            <LifeBuoy className="w-4 h-4" />
            4You Ride - لوحة الكابتن
          </span>
        ) : isAdmin ? (
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            4You Ride - لوحة الإدارة
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5">
            <UserRound className="w-4 h-4" />
            4You Ride - خدمة النقل بين المحافظات
          </span>
        )}
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <NotificationsProvider>
          <DashboardRouter />
        </NotificationsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
