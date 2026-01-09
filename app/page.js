'use client';
import { useState } from "react";

export default function Login() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError("Password kam az kam 6 characters ka hona chahiye!");
      return;
    }

    console.log("Submitted Data:", {
      mode: isLogin ? "Login" : "Sign Up",
      name: isLogin ? "N/A" : name,
      email,
      password
    });
    
    alert(isLogin ? "Login Successful!" : "Account Created Successfully!");
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setName('');
    setEmail('');
    setPassword('');
    setError('');
  };

  return (
    <div className="container">
      <form className="auth-form" onSubmit={handleSubmit}>
        
        <h1>{isLogin ? "Login" : "Sign Up"}</h1>

        {error && <p style={{ color: 'red', fontSize: '13px', marginBottom: '10px' }}>{error}</p>}

        
        {!isLogin && (
          <input 
            type="text" 
            placeholder="Full Name" 
            className="input-field" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required 
          />
        )}

        <input 
          type="email" 
          className="input-field" 
          placeholder="Email Here" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input 
          type="password" 
          className="input-field" 
          placeholder="Password Here" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn">
          {isLogin ? "Login" : "Create Account"}
        </button>

        <p onClick={toggleMode} style={{ marginTop: "15px", cursor: "pointer", color: "blue", textAlign: "center" }}>
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
        </p>
      </form>
    </div>
  );
}
