const employees=[
     {
        id:1,
        name:"Rahul",
        department:"Developer",
        status:"Active"
    },

    {
        id:2,
        name:"Aman",
        department:"HR",
        status:"Active"
    },

    {
        id:3,
        name:"Priya",
        department:"Designer",
        status:"Inactive"
    }
]
const EmployeeTable=()=>{
    return(
        <div className="bg-white mt-8 rounded-xl shadow-md p-5">
            <h2 className="text-xl font-bold mb-5">Recent Employees</h2>
            <table className="w-full">
                <thead>
                    <tr className="border-b">
                        <th className="text-left py-3">Name</th>

                        <th className="text-left">Department</th>

                        <th className="text-left">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee)=>{
                        <tr 
                         key={employee.id}
                         className="border-b hover:bg-gray-50">
                            <td className="py-4">
                                {employee.name}
                            </td>
                            <td>
                                 {employee.department}
                            </td>
                            <td>
                                {employee.status}
                            </td>
                         </tr>
                    })}
                </tbody>
            </table>
        </div>
    )
}
export default EmployeeTable