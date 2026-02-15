/// <reference path="./remote.d.ts" />
import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

const InventoryModule = lazy(() => import('remote_inventory/InventoryApp'));
const FinanceModule = lazy(() => import('remote_finance/FinanceApp'));

function App() {
  return (
    <BrowserRouter>
      <div style={styles.layout}>
        <aside style={styles.sidebar}>
          <nav style={styles.nav}>
            <NavLink
              to="/"
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.navLinkActive : {}),
              })}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/inventory"
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.navLinkActive : {}),
              })}
            >
              Inventory
            </NavLink>
            <NavLink
              to="/finance"
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.navLinkActive : {}),
              })}
            >
              Finance
            </NavLink>
          </nav>
        </aside>
        <main style={styles.main}>
          <Suspense fallback={<div style={styles.loading}>Loading module...</div>}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/inventory/*" element={<InventoryModule />} />
              <Route path="/finance/*" element={<FinanceModule />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}

function Dashboard() {
  return (
    <div style={styles.dashboard}>
      <h1>ERP Dashboard</h1>
      <p>Welcome to the Enterprise Resource Planning system.</p>
      <p>Navigate to <strong>Inventory</strong> or <strong>Finance</strong> to access modules.</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  layout: {
    display: 'flex',
    minHeight: '100vh',
  },
  sidebar: {
    width: 220,
    backgroundColor: '#1e293b',
    padding: 24,
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  navLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    padding: '12px 16px',
    borderRadius: 8,
    transition: 'all 0.2s',
  },
  navLinkActive: {
    color: '#f8fafc',
    backgroundColor: '#334155',
  },
  main: {
    flex: 1,
    padding: 32,
    backgroundColor: '#f8fafc',
  },
  loading: {
    padding: 48,
    fontSize: 18,
    color: '#64748b',
  },
  dashboard: {
    maxWidth: 640,
  },
};

export default App;
