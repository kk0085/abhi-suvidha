import { BrowserRouter, Routes, Route } from "react-router-dom";

import SuvidhaaHero from "./SuvidhaaHero";
import Login from "./login";
import Forget from "./forget";
import Forgetpassword from "./forgetpassword";



function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<SuvidhaaHero />} />
                <Route path="/login" element={<Login />} />
                <Route path="/forget" element={<Forget />} />
                <Route path="/password" element={<Forgetpassword />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;