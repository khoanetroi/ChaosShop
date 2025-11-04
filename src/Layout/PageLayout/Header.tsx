import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="bg-gray-800 text-white py-4 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-2xl">🛍️</span>
                    </div>
                    <span className="text-3xl font-bold gradient-text">ChaosShop</span>
                </div>
                <nav className="flex space-x-4">
                    <Link to="/" className="hover:text-white transition-colors">Home</Link>
                    <Link to="/products" className="hover:text-white transition-colors">Products</Link>
                    <Link to="/cart" className="hover:text-white transition-colors">Cart</Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;
