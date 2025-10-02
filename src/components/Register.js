import { useState } from "react";
import axios from '../api/axiosInstance';
import { useNavigate } from "react-router-dom";

const Register = () => {

    const [form,setForm]=useState({username:'',email:'',password:''});
    const navigate = useNavigate();
    const handleChange = e => setForm(({...form,[e.target.name]:e.target.value}));
    const handleSubmit = async e =>{
        e.preventDefault();
        try{
            await axios.post('/auth/register',{...form,roles:['user']});            
            navigate('/');
        }catch(err){
            alert('Registration Failed')
        }
    }
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="flex item-center justify-center ">
                <div className="bg-white p-6 rounded-lg shadow-lg w-96  mt-6">
                    <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>                
                    <form onSubmit={handleSubmit}>
                        <input type="text" name="username" placeholder="Username" className="w-full p-2 border rounded mb-2" onChange={handleChange}/>
                        <input type="email" name="email" placeholder="Email" className="w-full p-2 border rounded mb-2" onChange={handleChange}/>
                        <input type="password" name="password" placeholder="Password" className="w-full p-2 border rounded mb-2" onChange={handleChange}/>
                        <button className="w-full bg-green-500 text-white p-2 rounded">Register</button>
                    </form>
                </div>
            </div>
        </div>
    )
}


export default Register;