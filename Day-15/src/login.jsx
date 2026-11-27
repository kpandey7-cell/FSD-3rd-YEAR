import React from 'react'

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const 
        return (
        <div>
            <h1>Login Page</h1>
            <input
                type='email'
                placeholder='Enter your Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}></input>
            <br></br>
            <input
                type='password'
                placeholder='Enter your Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}></input>
            <br></br>
        </div>
    )
}

export default Login