import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Vendors from "./pages/Vendors";
import ProtectedRoute from "./component/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route
                    path="/vendors"
                    element={
                        <ProtectedRoute>
                            <Vendors />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
