// // // import React from 'react';
// // // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// // // import { Toaster } from 'react-hot-toast';
// // // import { AuthProvider, useAuth } from './context/AuthContext';
// // // import { SocketProvider } from './context/SocketContext';

// // // import LoginPage        from './pages/LoginPage';
// // // import RegisterPage     from './pages/RegisterPage';
// // // import TouristDashboard from './pages/TouristDashboard';
// // // import TouristMapPage   from './pages/TouristMapPage';
// // // import TouristAlertsPage from './pages/TouristAlertsPage';
// // // import TouristCallsPage from './pages/TouristCallsPage';
// // // import ProfilePage      from './pages/ProfilePage';
// // // import AdminDashboard   from './pages/AdminDashboard';
// // // import TouristsListPage from './pages/TouristsListPage';
// // // import AlertsPage       from './pages/AlertsPage';
// // // import AdminCallsPage   from './pages/AdminCallsPage';
// // // import EFIRPage         from './pages/EFIRPage';
// // // import BlockchainPage   from './pages/BlockchainPage';
// // // import GeofencePage     from './pages/GeofencePage';
// // // import MapPage          from './pages/MapPage';

// // // const Loader = () => (
// // //   <div className="flex items-center justify-center h-screen bg-gray-950">
// // //     <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
// // //   </div>
// // // );

// // // const Guard = ({ children, roles }) => {
// // //   const { user, loading } = useAuth();
// // //   if (loading) return <Loader />;
// // //   if (!user) return <Navigate to="/login" replace />;
// // //   if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
// // //   return children;
// // // };

// // // const HomeRedirect = () => {
// // //   const { user, loading } = useAuth();
// // //   if (loading) return <Loader />;
// // //   if (!user) return <Navigate to="/login" replace />;
// // //   return <Navigate to={user.role === 'tourist' ? '/tourist' : '/admin'} replace />;
// // // };

// // // const AUTHORITY = ['admin','police','tourism_dept'];

// // // export default function App() {
// // //   return (
// // //     <AuthProvider>
// // //       <SocketProvider>
// // //         <BrowserRouter>
// // //           <Toaster position="top-right" toastOptions={{
// // //             style: { background: '#1f2937', color: '#f9fafb', border: '1px solid #374151' },
// // //             duration: 4000
// // //           }} />
// // //           <Routes>
// // //             <Route path="/login"    element={<LoginPage />} />
// // //             <Route path="/register" element={<RegisterPage />} />
// // //             <Route path="/"         element={<HomeRedirect />} />

// // //             {/* Tourist */}
// // //             <Route path="/tourist"         element={<Guard roles={['tourist']}><TouristDashboard /></Guard>} />
// // //             <Route path="/tourist/map"     element={<Guard roles={['tourist']}><TouristMapPage /></Guard>} />
// // //             <Route path="/tourist/alerts"  element={<Guard roles={['tourist']}><TouristAlertsPage /></Guard>} />
// // //             <Route path="/tourist/calls"   element={<Guard roles={['tourist']}><TouristCallsPage /></Guard>} />
// // //             <Route path="/tourist/profile" element={<Guard roles={['tourist']}><ProfilePage /></Guard>} />

// // //             {/* Admin / Police / Tourism */}
// // //             <Route path="/admin"            element={<Guard roles={AUTHORITY}><AdminDashboard /></Guard>} />
// // //             <Route path="/admin/map"        element={<Guard roles={AUTHORITY}><MapPage /></Guard>} />
// // //             <Route path="/admin/tourists"   element={<Guard roles={AUTHORITY}><TouristsListPage /></Guard>} />
// // //             <Route path="/admin/alerts"     element={<Guard roles={AUTHORITY}><AlertsPage /></Guard>} />
// // //             <Route path="/admin/calls"      element={<Guard roles={AUTHORITY}><AdminCallsPage /></Guard>} />
// // //             <Route path="/admin/efir"       element={<Guard roles={AUTHORITY}><EFIRPage /></Guard>} />
// // //             <Route path="/admin/blockchain" element={<Guard roles={['admin']}><BlockchainPage /></Guard>} />
// // //             <Route path="/admin/geofence"   element={<Guard roles={['admin','tourism_dept']}><GeofencePage /></Guard>} />
// // //           </Routes>
// // //         </BrowserRouter>
// // //       </SocketProvider>
// // //     </AuthProvider>
// // //   );
// // // }

// // // client/src/App.js
// // // CHANGE: Added import for TouristMapPage + one new Route for /tourist/map
// // // Everything else is exactly the same as original.

// // import React from 'react';
// // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// // import { Toaster } from 'react-hot-toast';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { SocketProvider } from './context/SocketContext';

// // // Pages
// // import HomePage from './pages/Home';
// // import LoginPage from './pages/LoginPage';
// // import RegisterPage from './pages/RegisterPage';
// // import TouristDashboard from './pages/TouristDashboard';
// // import TouristMapPage from './pages/TouristMapPage';
// // import TouristAlertsPage from './pages/TouristAlertsPage';   
// // import TouristCallsPage from './pages/TouristCallsPage'; 
// // import AdminDashboard from './pages/AdminDashboard';
// // import TouristsListPage from './pages/TouristsListPage';
// // import AlertsPage from './pages/AlertsPage';
// // import AdminCallsPage from './pages/AdminCallsPage';
// // import EFIRPage from './pages/EFIRPage';
// // import BlockchainPage from './pages/BlockchainPage';
// // import GeofencePage from './pages/GeofencePage';
// // import ProfilePage from './pages/ProfilePage';
// // import MapPage from './pages/MapPage';
// // import PoliceDashboard from './pages/PoliceDashboard';
// // import PoliceTouristsPage from './pages/PoliceTouristsPage';
// // import PoliceAlertsPage from './pages/PoliceAlertsPage';
// // import PoliceCallsPage from './pages/PoliceCallsPage';
// // import PoliceContactsPage from './pages/PoliceContactsPage';

// // // const ProtectedRoute = ({ children, roles }) => {
// // //   const { user, loading } = useAuth();
// // //   if (loading) return <div className="flex items-center justify-center h-screen"><div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>;
// // //   if (!user) return <Navigate to="/login" />;
// // //   if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
// // //   return children;
// // // };

// // // function ProtectedRoute({ allowedRoles, children }) {
// // //   const { user } = useAuth();
// // //   if (!user) return <Navigate to="/login" />;
// // //   if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/unauthorized" />;
// // //   return children;
// // // }
// // function ProtectedRoute({ roles, children }) {
// //   const { user } = useAuth();
// //   if (!user) return <Navigate to="/login" />;
// //   if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
// //   return children;
// // }

// // const HomeRedirect = () => {
// //   const { user } = useAuth();
// //   if (!user) return <Navigate to="/login" />;
// //   if (user.role === 'tourist') return <Navigate to="/tourist" />;
// //   if (user.role === 'police')  return <Navigate to="/police" />;   
// //   return <Navigate to="/admin" />;
// // };

// // function App() {
// //   return (
// //     <AuthProvider>
// //       <SocketProvider>
// //         <BrowserRouter>
// //           <Toaster position="top-right" toastOptions={{
// //             style: { background: '#1f2937', color: '#f9fafb', border: '1px solid #374151' }
// //           }} />
// //           <Routes>
// //             <Route path="/" element={<HomePage />} />
// //             <Route path="/login" element={<LoginPage />} />
// //             <Route path="/register" element={<RegisterPage />} />
// //             {/* <Route path="/" element={<HomeRedirect />} /> */}
// //             <Route path="/tourist" element={<ProtectedRoute roles={['tourist']}><TouristDashboard /></ProtectedRoute>} />
// //             <Route path="/tourist/profile" element={<ProtectedRoute roles={['tourist']}><ProfilePage /></ProtectedRoute>} />
// //             <Route path="/tourist/map" element={<ProtectedRoute roles={['tourist']}><TouristMapPage /></ProtectedRoute>} /> 
// //             <Route path="/tourist/alerts" element={<ProtectedRoute roles={['tourist']}><TouristAlertsPage /></ProtectedRoute>} /> 
// //             <Route path="/tourist/calls" element={<ProtectedRoute roles={['tourist']}><TouristCallsPage /></ProtectedRoute>} /> 
// //             <Route path="/admin" element={<ProtectedRoute roles={['admin','police','tourism_dept']}><AdminDashboard /></ProtectedRoute>} />
// //             <Route path="/admin/tourists" element={<ProtectedRoute roles={['admin','police','tourism_dept']}><TouristsListPage /></ProtectedRoute>} />
// //             <Route path="/admin/alerts" element={<ProtectedRoute roles={['admin','police','tourism_dept']}><AlertsPage /></ProtectedRoute>} />
// //             <Route path="/admin/efir" element={<ProtectedRoute roles={['admin','police','tourism_dept']}><EFIRPage /></ProtectedRoute>} />
// //             <Route path="/admin/blockchain" element={<ProtectedRoute roles={['admin']}><BlockchainPage /></ProtectedRoute>} />
// //             <Route path="/admin/geofence" element={<ProtectedRoute roles={['admin','tourism_dept']}><GeofencePage /></ProtectedRoute>} />
// //             <Route path="/admin/map" element={<ProtectedRoute roles={['admin','police','tourism_dept']}><MapPage /></ProtectedRoute>} />
// //             <Route path="/police/dashboard" element={ <ProtectedRoute allowedRoles={['police', 'admin']}> <PoliceDashboard /> </ProtectedRoute>}/>
// //             <Route path="/police"          element={<ProtectedRoute roles={['police','admin']}><PoliceDashboard /></ProtectedRoute>} />
// //             <Route path="/police/map"      element={<ProtectedRoute roles={['police','admin']}><MapPage /></ProtectedRoute>} />
// //             <Route path="/police/tourists" element={<ProtectedRoute roles={['police','admin']}><TouristsListPage /></ProtectedRoute>} />
// //             <Route path="/police/alerts"   element={<ProtectedRoute roles={['police','admin']}><AlertsPage /></ProtectedRoute>} />
// //             <Route path="/police/calls"    element={<ProtectedRoute roles={['police','admin']}><AdminCallsPage /></ProtectedRoute>} />
            
// //             <Route path="/police"          element={<ProtectedRoute roles={['police','admin']}><PoliceDashboard /></ProtectedRoute>} />
// //             <Route path="/police/map"      element={<ProtectedRoute roles={['police','admin']}><MapPage /></ProtectedRoute>} />
// //             <Route path="/police/tourists" element={<ProtectedRoute roles={['police','admin']}><PoliceTouristsPage /></ProtectedRoute>} />
// //             <Route path="/police/alerts"   element={<ProtectedRoute roles={['police','admin']}><PoliceAlertsPage /></ProtectedRoute>} />
// //             <Route path="/police/calls"    element={<ProtectedRoute roles={['police','admin']}><PoliceCallsPage /></ProtectedRoute>} />
// //             <Route path="/police/contacts" element={<ProtectedRoute roles={['police','admin']}><PoliceContactsPage /></ProtectedRoute>} />
// //           </Routes>
// //         </BrowserRouter>
// //       </SocketProvider>
// //     </AuthProvider>
// //   );
// // }

// // export default App;

// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import { SocketProvider } from './context/SocketContext';
 
// // Pages
// import HomePage         from './pages/Home';
// import LoginPage        from './pages/LoginPage';
// import RegisterPage     from './pages/RegisterPage';
// import TouristDashboard from './pages/TouristDashboard';
// import TouristMapPage   from './pages/TouristMapPage';
// import TouristAlertsPage from './pages/TouristAlertsPage';
// import TouristCallsPage from './pages/TouristCallsPage';
// import TouristEFIRPage from './pages/Touristefirpage';
// import AdminDashboard   from './pages/AdminDashboard';
// import TouristsListPage from './pages/TouristsListPage';
// import AlertsPage       from './pages/AlertsPage';
// import AdminCallsPage   from './pages/AdminCallsPage';
// import EFIRPage         from './pages/EFIRPage';
// import BlockchainPage   from './pages/BlockchainPage';
// import GeofencePage     from './pages/GeofencePage';
// import ProfilePage      from './pages/ProfilePage';
// import MapPage          from './pages/MapPage';
// import PoliceDashboard  from './pages/PoliceDashboard';
// import PoliceMapPage  from './pages/PoliceMapPage';

// // ── Consistent ProtectedRoute — always use `roles` prop ───────────────────────
// function ProtectedRoute({ roles, children }) {
//   const { user } = useAuth();
//   if (!user) return <Navigate to="/login" replace />;
//   if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
//   return children;
// }
 
// // ── Root redirect by role ─────────────────────────────────────────────────────
// const HomeRedirect = () => {
//   const { user } = useAuth();
//   if (!user) return <Navigate to="/login" replace />;
//   if (user.role === 'tourist') return <Navigate to="/tourist"  replace />;
//   if (user.role === 'police')  return <Navigate to="/police"   replace />;
//   return <Navigate to="/admin" replace />;
// };
 
// function App() {
//   return (
//     <AuthProvider>
//       <SocketProvider>
//         <BrowserRouter>
//           <Toaster position="top-right" toastOptions={{
//             style: { background: '#1f2937', color: '#f9fafb', border: '1px solid #374151' }
//           }} />
//           <Routes>
//             {/* Public */}
//             <Route path="/"         element={<HomePage />} />
//             <Route path="/login"    element={<LoginPage />} />
//             <Route path="/register" element={<RegisterPage />} />
//             <Route path="/home"     element={<HomeRedirect />} />
 
//             {/* ── Tourist ───────────────────────────────────────────────── */}
//             <Route path="/tourist"         element={<ProtectedRoute roles={['tourist']}><TouristDashboard /></ProtectedRoute>} />
//             <Route path="/tourist/profile" element={<ProtectedRoute roles={['tourist']}><ProfilePage /></ProtectedRoute>} />
//             <Route path="/tourist/map"     element={<ProtectedRoute roles={['tourist']}><TouristMapPage /></ProtectedRoute>} />
//             <Route path="/tourist/alerts"  element={<ProtectedRoute roles={['tourist']}><TouristAlertsPage /></ProtectedRoute>} />
//             <Route path="/tourist/calls"   element={<ProtectedRoute roles={['tourist']}><TouristCallsPage /></ProtectedRoute>} />
//             <Route path="/tourist/efir"    element={<ProtectedRoute roles={['tourist']}><TouristEFIRPage /></ProtectedRoute>} />
            
//             {/* ── Admin / Tourism Dept ───────────────────────────────────── */}
//             <Route path="/admin"            element={<ProtectedRoute roles={['admin','tourism_dept']}><AdminDashboard /></ProtectedRoute>} />
//             <Route path="/admin/map"        element={<ProtectedRoute roles={['admin','tourism_dept']}><MapPage /></ProtectedRoute>} />
//             <Route path="/admin/tourists"   element={<ProtectedRoute roles={['admin','tourism_dept']}><TouristsListPage /></ProtectedRoute>} />
//             <Route path="/admin/alerts"     element={<ProtectedRoute roles={['admin','tourism_dept']}><AlertsPage /></ProtectedRoute>} />
//             <Route path="/admin/calls"      element={<ProtectedRoute roles={['admin','tourism_dept']}><AdminCallsPage /></ProtectedRoute>} />
//             <Route path="/admin/efir"       element={<ProtectedRoute roles={['admin','tourism_dept']}><EFIRPage /></ProtectedRoute>} />
//             <Route path="/admin/blockchain" element={<ProtectedRoute roles={['admin']}><BlockchainPage /></ProtectedRoute>} />
//             <Route path="/admin/geofence"   element={<ProtectedRoute roles={['admin','tourism_dept']}><GeofencePage /></ProtectedRoute>} />
 
//             {/* ── Police — single self-contained dashboard ───────────────── */}
//             {/* All sections (tourists, alerts, calls, contacts, map)         */}
//             {/* are tabs inside PoliceDashboard — no separate page imports    */}
//             <Route path="/police"   element={<ProtectedRoute roles={['police','admin']}><PoliceDashboard /></ProtectedRoute>} />
//             <Route path="/police/map"   element={<ProtectedRoute roles={['police','admin']}><PoliceMapPage /></ProtectedRoute>} />
//             <Route path="/police/*" element={<ProtectedRoute roles={['police','admin']}><PoliceDashboard /></ProtectedRoute>} />
//           </Routes>
//         </BrowserRouter>
//       </SocketProvider>
//     </AuthProvider>
//   );
// }
 
// export default App;import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';

// Pages
import HomePage          from './pages/Home';
import LoginPage         from './pages/LoginPage';
import RegisterPage      from './pages/RegisterPage';
import TouristDashboard  from './pages/TouristDashboard';
import TouristMapPage    from './pages/TouristMapPage';
import TouristAlertsPage from './pages/TouristAlertsPage';
import TouristCallsPage  from './pages/TouristCallsPage';
import TouristEFIRPage   from './pages/Touristefirpage';   
import ProfilePage       from './pages/ProfilePage';
import AdminDashboard    from './pages/AdminDashboard';
import TouristsListPage  from './pages/TouristsListPage';
import AlertsPage        from './pages/AlertsPage';
import AdminCallsPage    from './pages/AdminCallsPage';
import EFIRPage          from './pages/EFIRPage';
import BlockchainPage    from './pages/BlockchainPage';
import GeofencePage      from './pages/GeofencePage';
import MapPage           from './pages/MapPage';
import PoliceDashboard   from './pages/PoliceDashboard';   // handles ALL police sections internally

// ── Protected route ──────────────────────────────────────────────────────────
function ProtectedRoute({ roles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

// ── Root redirect by role ─────────────────────────────────────────────────────
const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'tourist') return <Navigate to="/tourist"  replace />;
  if (user.role === 'police')  return <Navigate to="/police"   replace />;
  return <Navigate to="/admin" replace />;
};

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Toaster position="top-right" toastOptions={{
            style: { background: '#1f2937', color: '#f9fafb', border: '1px solid #374151' }
          }} />
          <Routes>
            {/* Public */}
            <Route path="/"         element={<HomePage />} />
            <Route path="/login"    element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/home"     element={<HomeRedirect />} />

            {/* ── Tourist ────────────────────────────────────────────────── */}
            <Route path="/tourist"         element={<ProtectedRoute roles={['tourist']}><TouristDashboard /></ProtectedRoute>} />
            <Route path="/tourist/map"     element={<ProtectedRoute roles={['tourist']}><TouristMapPage /></ProtectedRoute>} />
            <Route path="/tourist/alerts"  element={<ProtectedRoute roles={['tourist']}><TouristAlertsPage /></ProtectedRoute>} />
            <Route path="/tourist/calls"   element={<ProtectedRoute roles={['tourist']}><TouristCallsPage /></ProtectedRoute>} />
            <Route path="/tourist/efir"    element={<ProtectedRoute roles={['tourist']}><TouristEFIRPage /></ProtectedRoute>} />
            <Route path="/tourist/profile" element={<ProtectedRoute roles={['tourist']}><ProfilePage /></ProtectedRoute>} />

            {/* ── Admin / Tourism Dept / Police ───────────────────────────── */}
            <Route path="/admin"            element={<ProtectedRoute roles={['admin','police','tourism_dept']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/map"        element={<ProtectedRoute roles={['admin','police','tourism_dept']}><MapPage /></ProtectedRoute>} />
            <Route path="/admin/tourists"   element={<ProtectedRoute roles={['admin','police','tourism_dept']}><TouristsListPage /></ProtectedRoute>} />
            <Route path="/admin/alerts"     element={<ProtectedRoute roles={['admin','police','tourism_dept']}><AlertsPage /></ProtectedRoute>} />
            <Route path="/admin/calls"      element={<ProtectedRoute roles={['admin','police','tourism_dept']}><AdminCallsPage /></ProtectedRoute>} />
            <Route path="/admin/efir"       element={<ProtectedRoute roles={['admin','police','tourism_dept']}><EFIRPage /></ProtectedRoute>} />
            <Route path="/admin/blockchain" element={<ProtectedRoute roles={['admin']}><BlockchainPage /></ProtectedRoute>} />
            <Route path="/admin/geofence"   element={<ProtectedRoute roles={['admin','police','tourism_dept']}><GeofencePage /></ProtectedRoute>} />

            {/* ── Police ─────────────────────────────────────────────────────
                ALL police sections (dashboard, map, tourists, alerts, calls,
                e-fir) are handled INTERNALLY by PoliceDashboard via its own
                sidebar state — no separate page components needed.
                The wildcard /police/* catches sidebar navigation links
                so the browser URL can change without routing away.          */}
            <Route path="/police"   element={<ProtectedRoute roles={['police','admin']}><PoliceDashboard /></ProtectedRoute>} />
            <Route path="/police/map" element={<ProtectedRoute roles={['police','admin']}><MapPage /></ProtectedRoute>} />
            <Route path="/police/*" element={<ProtectedRoute roles={['police','admin']}><PoliceDashboard /></ProtectedRoute>} />
          </Routes>
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;

