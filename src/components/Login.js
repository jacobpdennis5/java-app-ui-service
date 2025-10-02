import { useState } from "react";
import axios from '../api/axiosInstance';
import { useNavigate } from "react-router-dom";

const Login = () => {

    const [username,setUserName]=useState('');
    const [password,setPassword]=useState('');
    const navigate = useNavigate();

    const handleLogin = async e =>{
        e.preventDefault();
        try{
            const response = await axios.post('/auth/login',{username,password});
            localStorage.setItem('token',response.data.token);
            navigate('/dashboard');
        }catch(err){
            alert('Invalid Login')
        }
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="flex item-center justify-center bg-gray-100">
                <div className="bg-white p-6 rounded-lg shadow-lg w-96  mt-6">
                    <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
                    <form onSubmit={handleLogin} >
                        <input type="text" name="username" placeholder="Username" className="w-full p-2 border rounded mb-2" value={username} onChange={e=>setUserName(e.target.value)}/>
                        <input type="password" name="password" placeholder="Password" className="w-full p-2 border rounded mb-2" value={password} onChange={e=>setPassword(e.target.value)}/>
                        <button className="w-full bg-blue-500 text-white p-2 rounded">Login</button>
                    </form>
                </div>
            </div>
        </div>
    )
}


export default Login;