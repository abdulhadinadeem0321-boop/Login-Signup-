import React, { useState } from "react";

export default function AuthApp() {
  const [isLogin, setIsLogin] = useState(true); // true = login, false = signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]); // signup users list
  const [message, setMessage] = useState("");

  // handle signup
  const handleSignup = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setMessage("Please fill all fields");
      return;
    }
    const userExists = users.find((u) => u.email === email);
    if (userExists) {
      setMessage("User already exists");
    } else {
      setUsers([...users, { email, password }]);
      setMessage("Signup successful! Now login.");
      setEmail("");
      setPassword("");
      setIsLogin(true);
    }
  };

  // handle login
  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      setMessage("Login successful!");
    } else {
      setMessage("Invalid email or password");
    }
  };

  return (
    <div className="div" >
      <h2 className="h2" >{isLogin ? "Login" : "Signup"}</h2>

      <form onSubmit={isLogin ? handleLogin : handleSignup}>
        <input className="input1"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br /><br />
        <input className="input2"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br /><br />
        <button className="btn1" type="submit">{isLogin ? "Login" : "Signup"}</button>
      </form>

      <p className="p" >{message}</p>

      <p className="p">  
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button className="btn2" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Signup" : "Login"}
        </button>
      </p>
    </div>
  );
}
