import Navbar from "../../common/Navbar";
import Sidebar from "../../common/Sidebar";
import DashboardCard from "../../common/DashboardCard";
import EmployeeTable from "../../admin/EmployeeTable";

const DashBoard=()=>{
    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar/>
            <div className="flex">
                <Sidebar/>
                <main className="flex-1 p-8">
                    <h1 className="text-3xl font-bold mb-8">
                        Dashboard
                    </h1>
                    <div className="grid grid-cols-3 gap-6">
                        <DashboardCard
                         title="Total Employees"
                         value="25"/>
                         <DashboardCard
              title="Active Employees"
              value="20"
            />

            <DashboardCard
              title="Pending Tasks"
              value="12"
            />
                    </div>
                    <EmployeeTable/>
                </main>
            </div>
        </div>
    )
}
export default DashBoard