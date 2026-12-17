import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AllMedicines from './pages/AllMedicines.jsx';
import MedicineForm from './pages/MedicineForm.jsx';
import { clearSession, getSession, saveSession } from './utils/session.js';

export default function App() {
  const [session, setSession] = useState(getSession);

  function handleLogin(data) {
    saveSession(data);
    setSession(data);
  }

  function handleLogout() {
    clearSession();
    setSession(null);
  }

  // api.js sends this event when the server says the token is no longer valid
  useEffect(() => {
    window.addEventListener('session-expired', handleLogout);
    return () => window.removeEventListener('session-expired', handleLogout);
  }, []);

  const loggedIn = Boolean(session);

  return (
    <>
      <Navbar user={session?.user} onLogout={handleLogout} />
      <main className="container">
        <Routes>
          <Route path="/register" element={loggedIn ? <Navigate to="/" replace /> : <Register onLogin={handleLogin} />} />
          <Route path="/login" element={loggedIn ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />} />

          {/* Pages below are available only after login */}
          <Route element={<ProtectedRoute loggedIn={loggedIn} />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/medicines" element={<AllMedicines />} />
            <Route path="/medicines/new" element={<MedicineForm key="new" />} />
            <Route path="/medicines/:id/edit" element={<MedicineForm key="edit" />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="footer">Learning project only. Not a medical product.</footer>
    </>
  );
}
