import { useState,useEffect } from "react";
import axios from '../api/axiosInstance';
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const [Activites,setActivites] = useState([]);
    const navigate=useNavigate();
    useEffect(()=>{
        axios.get('/activities')
        .then(res=>setActivites(res.data.content))
        .catch(()=>alert("Error loading activities"));
    },[])

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="flex item-center justify-center ">
                <div className="bg-white rounded-lg shadow-lg w-[900px] h-[500px] mt-6">
                    <div className="container mx-auto p-4">
                        <h2 className="text-2xl font-bold mb-4">My Activites</h2>
                        <button className="mb-4 bg-blue-500 text-white p-2 rounded" onClick={()=>navigate('/add-activity')}>Add Activity</button>
                        <table className="w-full bg-white shadow rounded-lg">
                            <thead>
                                <tr className="bg-gray-200">
                                    <th className="p-2">Title</th>
                                    <th className="p-2">Description</th>
                                    <th className="p-2">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Activites.map((a,i)=>(
                                    <tr className="border-b" key={i}>
                                    <td className="p-2">{a.title}</td>
                                    <td className="p-2">{a.description}</td>
                                    <td className="p-2">{a.status}</td>
                                    </tr>
                                ))}
                               
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default Dashboard;