import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function TeacherLayout() {
    return (
        <div className="min-h-screen flex">
            <Sidebar basePath="/teacher" />
            <main className="flex-1 ml-72 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
}
