import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AdminLayout() {
    const location = useLocation();
    
    return (
        <div className="min-h-screen flex">
            <Sidebar basePath="/admin" />
            <main className="flex-1 ml-72 overflow-y-auto">
                {location.pathname === '/admin' && (
                    <div className="px-8 pt-10">
                        <Outlet />
                    </div>
                )}
                {location.pathname !== '/admin' && (
                    <div className="px-8 pt-10">
                        <Outlet />
                    </div>
                )}
            </main>
        </div>
    );
}
