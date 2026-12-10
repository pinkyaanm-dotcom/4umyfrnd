import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { ThemeProvider } from './hooks/useTheme';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardPage from './pages/DashboardPage';
import ChatbotPage from './pages/ChatbotPage';
import AiToolsPage from './pages/AiToolsPage';
import AiBooksPage from './pages/AiBooksPage';
import CreateWebsitePage from './pages/CreateWebsitePage';
import CodingLabPage from './pages/CodingLabPage';
import QuizzesPage from './pages/QuizzesPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/chatbot" element={<ChatbotPage />} />
              <Route path="/ai-tools" element={<AiToolsPage />} />
              <Route path="/ai-books" element={<AiBooksPage />} />
              <Route path="/create-website" element={<CreateWebsitePage />} />
              <Route path="/coding-lab" element={<CodingLabPage />} />
              <Route path="/quizzes" element={<QuizzesPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
