import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import PrivateRoute from "./routes/PrivateRoute";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import UserPage from "./pages/UserPage";
import ClientsPage from "./pages/ClientsPage";
import DocumentsPage from "./pages/DocumentsPage";
import InvoicingPage from "./pages/InvoicingPage";
import ReportsPage from "./pages/ReportsPage";

import Navbar from "./components/Navbar";



function App() {
    return (
        <Router>
            <AuthProvider>

                

                <Navbar />

                <Routes>
                    <Route path="/" element={<Navigate to="/login" />} />

                    {/* Publiczne */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    {/* Prywatne */}
                    <Route
                        path="/dashboard"
                        element={
                            <PrivateRoute>
                                <DashboardPage />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/users"
                        element={
                            <PrivateRoute>
                                <UserPage />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/clients"
                        element={
                            <PrivateRoute>
                                <ClientsPage />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/documents"
                        element={
                            <PrivateRoute>
                                <DocumentsPage />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/invoicing"
                        element={
                            <PrivateRoute>
                                <InvoicingPage />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/reports"
                        element={
                            <PrivateRoute>
                                <ReportsPage />
                            </PrivateRoute>
                        }
                    />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
