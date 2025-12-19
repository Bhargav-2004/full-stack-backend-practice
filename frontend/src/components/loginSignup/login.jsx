import {useEffect, useState} from 'react';
import React from 'react';

const Login = () =>{
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [mess, setMess] = useState("");
    
    const handleSubmit = (e) => {
        e.preventDefault();
        
        fetch('http://localhost:3000/api/login', {
            method : 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify({
                username,
                password
            })
        })
        .then(res => res.json())
        .then(data => setMess(data.message))
        .catch(err => console.error(err));
    }
    
    return (
        <div>
            <div>
                <h1> Login </h1>
                <form onSubmit = {handleSubmit}>
                    <label> username</label>
                    <input
                     type = 'email'
                     value = {username}
                     onChange = {(e) => setUsername(e.target.value)}
                     required
                    />

                    <label> password </label>
                    <input 
                     type = "password"
                     value ={password}
                     onChange = {(e) => setPassword(e.target.value)}
                     required
                    />
                    
                    <button type = 'submit' >Submit</button>
                </form>
            </div>
            
            <div>
                <h1> {mess}</h1>
            </div>
        </div>
    )
}

export default Login;