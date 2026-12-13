import {Link} from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer(){


    return(
        <footer>
            <div className="bg-[#FAFAFA] px-6 py-10 ">
                <div className="mx-auto flex w-full max-w-6xl items-center justify-between ">
                    <h2 className="text-2xl font-bold text-[#252B42]">
                        Bandage
                    </h2>
                    <div className="flex items-center gap-5 text-[#23A6F0]">
                        <FaFacebook size={24} />
                        <FaInstagram size={24} />
                        <FaTwitter size={24} />
                    </div>
                </div>

            </div>

             <div className="px-6 py-12">
                 <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 lg:flex-row lg:justify-between">

                     <div className="flex flex-col gap-3">
                        <h3 className="mb-2 font-bold text-[#252B42]">
                        Company Info
                        </h3>

                        <Link to="/about">About Us</Link>
                        <Link to="/carrier">Carrier</Link>
                        <Link to="/careers">We are hiring</Link>
                        <Link to="/blog">Blog</Link>
                    </div>

                <div className="flex flex-col gap-3">
                        <h3 className="mb-2 font-bold text-[#252B42]">
                        Legal
                        </h3>

                        <Link to="/about">About Us</Link>
                        <Link to="/carrier">Carrier</Link>
                        <Link to="/careers">We are hiring</Link>
                        <Link to="/blog">Blog</Link>
                 </div>

                 <div className="flex flex-col gap-3">
                        <h3 className="mb-2 font-bold text-[#252B42]">
                        Features
                        </h3>

                        <Link to="/business-marketing">
                        Business Marketing
                        </Link>

                        <Link to="/user-analytic">
                        User Analytic
                        </Link>

                        <Link to="/live-chat">
                        Live Chat
                        </Link>

                        <Link to="/support">
                        Unlimited Support
                        </Link>
                    </div>

                     <div className="flex flex-col gap-3">
                            <h3 className="mb-2 font-bold text-[#252B42]">
                            Resources
                            </h3>

                            <Link to="/mobile">
                            IOS & Android
                            </Link>

                            <Link to="/demo">
                            Watch a Demo
                            </Link>

                            <Link to="/customers">
                            Customers
                            </Link>

                            <Link to="/api">
                            API
                            </Link>
                        </div>

                    <div className="flex flex-col">
                        <h3 className="mb-5 font-bold text-[#252B42]">
                        Get In Touch
                        </h3>

                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="border border-gray-300 bg-[#F9F9F9] px-4 py-3"
                        />

                        <button className="rounded-r-md bg-[#23A6F0] px-5 text-white">
                            Subscribe
                        </button>
                    </div>

                    <p className="mt-2 text-xs text-[#737373]">
                    Lore imp sum dolor Amit
                    </p>
                </div>
             </div>
            </div>
            <div className="flex flex-col bg-[#FAFAFA] px-6 py-6">
                 <div className="mx-auto w-full max-w-6xl">
                    <p className="text-[#737373]">
                    Made With Love By Finland All Right Reserved
                    </p>
                 </div>
            </div>
        </footer>
    )
}

export default Footer;
