import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function Profile() {

    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    const [data, setData] = useState(user);
    const [allUsers, setAllUsers] = useState([]);

    useEffect(() => {
        if (!user) {
            navigate("/");
        }

        fetch("http://localhost:5000/users")
            .then(res => res.json())
            .then(result => setAllUsers(result))
            .catch(err => console.log(err));

    }, []);

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const handleUpdate = async () => {
        try {
            const res = await fetch("http://localhost:5000/update", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await res.json();

            if (result.message) {
                alert(result.message);
                localStorage.setItem("user", JSON.stringify(data));

                const updatedUsers = allUsers.map(u =>
                    u.email === data.email ? data : u
                );

                setAllUsers(updatedUsers);
            }

        } catch (err) {
            alert("Update failed");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="profile-container">

            <div className="form">
                <h2>Your Profile</h2>

                <input name="firstName" value={data.firstName} onChange={handleChange}/>
                <input name="lastName" value={data.lastName} onChange={handleChange}/>
                <input name="school" value={data.school} onChange={handleChange}/>
                <input name="gender" value={data.gender} onChange={handleChange}/>
                <input name="age" value={data.age} onChange={handleChange}/>
                <input name="email" value={data.email} disabled />

                <button onClick={handleUpdate}>Update</button>

                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>

            <div className="users-panel">
                <h2 id="all_user">All Users</h2>

                {allUsers.map((u, index) => (
                    <div key={index} className="user-card">
                        <p><b>Name:</b> {u.firstName} {u.lastName}</p>
                        <p><b>Email:</b> {u.email}</p>
                        <p><b>School:</b> {u.school}</p>
                        <p><b>Gender:</b> {u.gender}</p>
                        <p><b>Age:</b> {u.age}</p>
                    </div>
                ))}
            </div>

        </div>
    );
}