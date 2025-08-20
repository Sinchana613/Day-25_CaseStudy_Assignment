import React, { useState } from 'react';

const LoginForm = () => {
  const [u, setU] = useState(""), [p, setP] = useState("");

  const submit = e => {
    e.preventDefault();
    u && p ? alert(`Welcome ${u}!`) : alert("Fill all fields");
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 250, margin: "50px auto", textAlign: "center" }}>
      <h3>Login</h3>
      <input placeholder="Username" value={u} onChange={e => setU(e.target.value)} /><br />
      <input type="password" placeholder="Password" value={p} onChange={e => setP(e.target.value)} /><br />
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;
