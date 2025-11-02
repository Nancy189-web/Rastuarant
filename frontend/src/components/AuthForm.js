import React, { useState } from 'react';

export default function AuthForm({ onRegister, onLogin }){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('login'); // or 'register'
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      setErr('');
      if(mode === 'register') await onRegister(email, password);
      else await onLogin(email, password);
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4">
          <h4 className="card-title mb-3">{mode === 'register' ? 'Register' : 'Login'}</h4>
          {err && <div className="alert alert-danger">{err}</div>}
          <form onSubmit={submit}>
            <div className="mb-2">
              <label className="form-label">Email</label>
              <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} required/>
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} required/>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-green" type="submit">{mode === 'register' ? 'Create account' : 'Login'}</button>
              <button type="button" className="btn btn-outline-secondary" onClick={()=>setMode(mode==='login'?'register':'login')}>
                {mode === 'login' ? 'Switch to Register' : 'Switch to Login'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
