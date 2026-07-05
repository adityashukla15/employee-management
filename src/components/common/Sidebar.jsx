import { FaHome, FaUsers,
    FaUserPlus,
    FaTasks,
    FaSignOutAlt, } from "react-icons/fa";


    const Sidebar=()=>{
        return (
            <aside className="bg-slate-900 text-white w-64 min-h-screen p-5">
                <h2 className="text-2xl font bold mb-10">Admin Panel</h2>
                <ul className="space-y-5">
                    <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400">
                        <FaHome/>
                        Dashboard
                    </li>
                    <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400">
                        <FaUserPlus/>
                        Add Employee
                    </li>
                    <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400">
                        <FaTasks/>
                        Tasks
                    </li>
                    <li className="flex items-center gap-3 cursor-pointer hover:text-red-400">
                        <FaSignOutAlt/>
                        Logout
                    </li>
                </ul>
            </aside>
        )
    }

    export default Sidebar