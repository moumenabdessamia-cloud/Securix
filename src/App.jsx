import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Catalogue from './pages/Catalogue';
import Produits from './pages/Produits';
import Produit from './pages/Produit';
import Panier from './pages/Panier';
import Login from './pages/Login';
import Profil from './pages/Profil';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import AdminRegister from './pages/AdminRegister';
import Offres from './pages/Offres';
import Categorie from './pages/Categorie';
import APropos from './pages/APropos';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Routes admin — sans Navbar/Footer */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/register" element={<AdminRegister />} />
                <Route path="/admin" element={
                    <ProtectedRoute>
                        <Admin />
                    </ProtectedRoute>
                } />

                {/* Routes client — avec Navbar/Footer */}
                <Route path="/" element={<><Navbar /><Banner /><Catalogue /><Footer /></>} />
                <Route path="/produits" element={<><Navbar /><Banner /><Produits /><Footer /></>} />
                <Route path="/produit/:id" element={<><Navbar /><Produit /><Footer /></>} />
                <Route path="/panier" element={<><Navbar /><Panier /><Footer /></>} />
                <Route path="/login" element={<><Navbar /><Login /><Footer /></>} />
                <Route path="/profil" element={<><Navbar /><Profil /><Footer /></>} />
                <Route path="/offres" element={<><Navbar /><Offres /><Footer /></>} />
                <Route path="/categorie/:id" element={<><Navbar /><Categorie /><Footer /></>} />
                <Route path="/apropos" element={<><Navbar /><APropos /><Footer /></>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;