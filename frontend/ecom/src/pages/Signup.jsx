import {useState} from "react";
import API from "../utils/api"
import {useNavigate} from 'react-router-dom';

function Signup()
{
    const [form,setForm]=useState({name:"",email:"",password:""});
    const navigate=useNavigate()

    const handleSubmit = async (e)=>
    {
        e.preventDefault();
        await API.post("/auth/signup",form);
        alert("User Registered Successfully");
        navigate("/");
    }
    return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>
      <input placeholder="Name" onChange={(e)=>setForm({...form,name:e.target.value})} />
      <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})} />
      <input placeholder="Password" type="password"
        onChange={(e)=>setForm({...form,password:e.target.value})}
      />
      <button type="submit">Signup</button>
    </form>
  );

}

export default Signup;