import { HashRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ClassDetailPage from './pages/ClassDetailPage';
import ClassesPage from './pages/ClassesPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import ClassFormPage from './pages/ClassFormPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/classes" element={<ClassesPage />} />
            <Route path="/classes/:id" element={<ClassDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<NotFoundPage />} />
              <Route element={<ProtectedRoute />}>
                  <Route path="/classes/new" element={<ClassFormPage />} />
                  <Route path="/classes/:id/edit" element={<ClassFormPage />} />
              </Route>
          </Route>
        </Routes>
      </HashRouter>
  );
}

export default App;