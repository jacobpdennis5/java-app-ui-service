import { useState } from "react";
import axios from '../api/axiosInstance';
import { useNavigate } from "react-router-dom";

const AddActivity = () => {
    const [form,setForm]=useState({title:'',description:'',status:'Pending'});
    const navigate = useNavigate();
    const handleChange = e => setForm(({...form,[e.target.name]:e.target.value}));
    const handleSubmit = async e =>{
        e.preventDefault();
        try{
            await axios.post('/activities/add',form);            
            navigate('/dashboard');
        }catch(err){
            alert('Add Failed')
        }
    }
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="flex item-center justify-center ">
                <div className="bg-white rounded-lg shadow-lg w-96 mt-6">
                    <div className="container mx-auto p-4">
                        <h2 className="text-2xl font-bold mb-4">My Activites</h2>
                        <form onSubmit={handleSubmit}>
                            <input type="text" name="title" placeholder="Title" className="w-full p-2 border rounded mb-2" onChange={handleChange}></input>
                            <input type="text" name="description" placeholder="Description" className="w-full p-2 border rounded mb-2"  onChange={handleChange}></input>
                            <button className="w-full bg-green-500 text-white p-2 rounded">Add</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default AddActivity;