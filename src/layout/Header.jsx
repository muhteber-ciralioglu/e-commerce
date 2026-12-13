
import {
    Phone,
    Mail,
    Menu,
    Search,
    User,
    Heart,
    ChevronDown,
    Package
} from "lucide-react";

import {
    FaInstagram,
    FaYoutube,
    FaFacebook,
    FaTwitter
} from "react-icons/fa";

import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import Gravatar from "react-gravatar";
import CartDropdown from "../components/CartDropdown";

function Header() {

    const user = useSelector((state) => state.client.user);
    const categories = useSelector((state) => state.product.categories);
    const location = useLocation();

    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    return (
        <header>

            <div className="hidden lg:flex bg-slate-800 text-white justify-between items-center px-6 py-3 text-sm">

                <div className="flex items-center gap-5">

                    <div className="flex items-center gap-2">
                        <Phone size={16}/>
                        <span>(225) 555-0118</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <Mail size={16}/>
                        <span>michelle.rivera@example.com</span>
                    </div>

                </div>

                <p>Follow Us and get a chance to win 80% off</p>

                <div className="flex items-center gap-2">
                    <span>Follow us:</span>
                    <FaInstagram/>
                    <FaYoutube/>
                    <FaFacebook/>
                    <FaTwitter/>
                </div>

            </div>

            <div className="flex items-center justify-between px-6 py-5">

                <Link to="/" className="text-2xl font-bold outline-none">
                    Bandage
                </Link>

                <nav className="hidden items-center gap-5 text-[#737373] font-bold lg:flex">

                    <Link to="/">Home</Link>

                    <div className="relative group">

                        <Link to="/shop" className="block py-2">
                            Shop
                        </Link>

                        <div className="absolute left-0 top-full z-50 hidden w-[400px] grid-cols-2 gap-8 bg-white p-6 shadow-lg group-hover:grid">

                            <div className="flex flex-col gap-4">

                                <h3 className="font-bold text-slate-800">
                                    Kadın
                                </h3>

                                {categories
                                    .filter((category) =>
                                        category.code.startsWith("k:")
                                    )
                                    .map((category) => (
                                        <Link
                                            key={category.id}
                                            to={`/shop/kadin/${category.code.split(":")[1]}/${category.id}`}
                                            className="text-gray-500 hover:text-blue-500"
                                        >
                                            {category.title}
                                        </Link>
                                    ))}

                            </div>

                            <div className="flex flex-col gap-4">

                                <h3 className="font-bold text-slate-800">
                                    Erkek
                                </h3>

                                {categories
                                    .filter((category) =>
                                        category.code.startsWith("e:")
                                    )
                                    .map((category) => (
                                        <Link
                                            key={category.id}
                                            to={`/shop/erkek/${category.code.split(":")[1]}/${category.id}`}
                                            className="text-gray-500 hover:text-blue-500"
                                        >
                                            {category.title}
                                        </Link>
                                    ))}

                            </div>

                        </div>

                    </div>

                    <Link to="/about">About</Link>
                    <Link to="/blog">Blog</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/pages">Pages</Link>

                </nav>

                <div className="hidden items-center gap-4 lg:flex">

                    <div className="flex items-center gap-2">

                        {user?.email ? (

                            <div className="relative">

                                <button
                                    type="button"
                                    onClick={() =>
                                        setIsUserMenuOpen((prev) => !prev)
                                    }
                                    aria-expanded={isUserMenuOpen}
                                    className="flex cursor-pointer items-center gap-2"
                                >

                                    <Gravatar
                                        email={user.email}
                                        size={32}
                                        default="identicon"
                                        className="rounded-full"
                                    />

                                    <span className="text-blue-600 font-semibold">
                                        {user.name}
                                    </span>

                                    <ChevronDown
                                        size={16}
                                        className={`text-blue-600 transition-transform ${
                                            isUserMenuOpen
                                                ? "rotate-180"
                                                : ""
                                        }`}
                                    />

                                </button>

                                {isUserMenuOpen && (

                                    <div className="absolute right-0 top-full z-50 mt-3 w-48 rounded-md border border-gray-200 bg-white shadow-lg">

                                        <Link
                                            to="/previous-orders"
                                            onClick={() =>
                                                setIsUserMenuOpen(false)
                                            }
                                            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#252B42] hover:bg-gray-100"
                                        >

                                            <Package
                                                size={18}
                                                className="text-[#23A6F0]"
                                            />

                                            Siparişlerim

                                        </Link>

                                    </div>

                                )}

                            </div>

                        ) : (

                            <>
                                <User size={18}/>

                                <Link
                                    to={{
                                        pathname: "/login",
                                        state: { from: location },
                                    }}
                                >
                                    Login
                                </Link>

                                <span>/</span>

                                <Link to="/register">
                                    Register
                                </Link>
                            </>

                        )}

                    </div>

                    <Search size={20}/>

                    <CartDropdown />

                    <Heart size={20}/>

                </div>

                <div className="flex items-center gap-5 lg:hidden">

                    <Search size={22}/>

                    <CartDropdown />

                    <Menu size={22}/>

                </div>

            </div>

            <nav className="flex flex-col items-center gap-6 py-8 lg:hidden text-[#737373] font-bold">

                <Link to="/">Home</Link>
                <Link to="/shop">Product</Link>
                <Link to="/pricing">Pricing</Link>
                <Link to="/contact">Contact</Link>

                {user?.email && (
                    <Link
                        to="/previous-orders"
                        className="flex items-center gap-2 text-[#23A6F0]"
                    >
                        <Package size={18}/>
                        Siparişlerim
                    </Link>
                )}

            </nav>

        </header>
    );
}

export default Header;
