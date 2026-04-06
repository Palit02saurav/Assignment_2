import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

export default function Authform() {
    const [isLogin, setIsLogin] = useState(true)
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        school: "",
        gender: "",
        age: "",
        email: "",
        password: ""
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSignup = async () => {
        try {
            const res = await fetch("http://localhost:5000/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)             
            })

            const data = await res.json()
            console.log("Signup Response:", data) 

            if (data.user) {
                localStorage.setItem("user", JSON.stringify(data.user))
                navigate("/profile")
            } else {
                alert(data.message)
            }
        } catch (error) {
            console.log("Signup Error:", error)
            alert("Backend Is Not Connected")
        }
    }

    const handleLogin = async () => {
        try {
            const res = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                })
            })

            const data = await res.json()
            console.log("Login Response:", data) 

            if (data.user) {
                localStorage.setItem("user", JSON.stringify(data.user))
                navigate("/profile")
            } else {
                alert(data.message)
            }
        } catch (error) {
            console.log("Login Error:", error)
            alert("Bacnkend Is Not Connected")
        }
    }

    return (
        <div className='container'>
            <div className='form-container'>
                <div className='form-toggle'>
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}> Login </button>
                    <button className={!isLogin ? 'active' : ""} onClick={() => setIsLogin(false)}> Signup </button>
                </div>

                {isLogin ? (
                    <div className='form'>
                        <h2>Login Form</h2>
                        <input name="email" onChange={handleChange} type='email' placeholder='Email'/>
                        <input name="password" onChange={handleChange} type='password' placeholder='Password'/>
                        <button onClick={handleLogin}>Login</button>
                    </div>
                ) : (
                    <div className='form'>
                        <h2>Signup Form</h2>
                        <input name="firstName" onChange={handleChange} type='text' placeholder='First Name'/>
                        <input name="lastName" onChange={handleChange} type='text' placeholder='Last Name'/>
                        <input name="school" onChange={handleChange} type='text' placeholder='School'/>
                        <input name="gender" onChange={handleChange} type='text' placeholder='Gender'/>
                        <input name="age" onChange={handleChange} type='number' placeholder='Age'/>
                        <input name="email" onChange={handleChange} type='email' placeholder='Email'/>
                        <input name="password" onChange={handleChange} type='password' placeholder='Password'/>
                        <button onClick={handleSignup}>Signup</button>
                    </div>
                )}
            </div>
        </div>
    )
}