import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar'
import Topbar from './Topbar';

const Layout = () => {
    return (
        <main className='bg-[#0f0f0f] h-screen flex'>
            <Sidebar />
            <div className='flex flex-1 flex-col'>
                <Topbar />
                <Outlet />
            </div>

        </main>
    )
}

export default Layout