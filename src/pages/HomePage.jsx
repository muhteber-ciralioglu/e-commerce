import heroImage from "../assets/hero.png";
import menImage from "../assets/men.png";
import womenImage from "../assets/women.png"
import accessoriesImage from "../assets/accessories.png";
import kidsImage from "../assets/kids.png"
import ProductCard from "../components/ProductCard";
import best1 from "../assets/best1.png";
import best2 from "../assets/best2.png";
import best3 from "../assets/best3.png";
import best4 from "../assets/best4.png";
import best5 from "../assets/best5.png";
import best6 from "../assets/best6.png";
import best7 from "../assets/best7.png";
import best8 from "../assets/best8.png";
import universe from "../assets/universe.png";
import post1 from "../assets/post1.png";
import post2 from "../assets/post2.png";
import post3 from "../assets/post3.png";
import vita from "../assets/vita.png";
import Post from "../components/Post";

import {Swiper, SwiperSlide} from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import TopCategories from "../components/TopCategories";


function HomePage(){
    const products = [best1,best2,best3,best4,best5,best6,best7,best8];

    const posts = [
            {
                image: post1,
                title: "Loudest à la Madison #1",
                subtitle: "(L'integral)",
                description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away."
            },
            {
                image: post2,
                title: "Loudest à la Madison #2 (L'integral)",
                subtitle: "(L'integral)",
                description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away."
            },
            {
                image: post3,
                title: "Loudest à la Madison #3 (L'integral)",
                subtitle: "(L'integral)",
                description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away."
            }
        ];

    return(
        <main>
            <TopCategories />
            <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{clickable: true}}
                className="
                    [&_.swiper-pagination-bullet]:w-16
                    [&_.swiper-pagination-bullet]:h-2
                    [&_.swiper-pagination-bullet]:rounded-none
                    [&_.swiper-pagination-bullet]:bg-white
                    [&_.swiper-button-next]:text-white
                    [&_.swiper-button-prev]:text-white"
                >
                <SwiperSlide>
                    <section className="relative h-[650px] overflow-hidden lg:h-auto">

                        <img
                            src={heroImage}
                            alt="New Collection"
                            className="h-full w-full object-cover object-center lg:h-auto"/>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center lg:items-start lg:px-24 lg:text-left">
                            <h5 className="mb-8 font-bold text-white">SUMMER 2026</h5>
                            <h1 className="mb-8 text-4xl font-bold text-white lg:text-6xl">NEW <br className="lg:hidden"/> COLLECTION</h1>
                            <p className="mb-8 max-w-[280px] text-xl text-white">We know how large objects will act, <br className="hidden lg:block"/>
                            but things on a small scale.</p>

                            <button className="rounded-md bg-green-500 px-10 py-4 font-bold text-white">
                                SHOP NOW
                            </button>
                        </div>

                    </section>
                </SwiperSlide>
                <SwiperSlide>
                    <section className="relative">

                        <img
                            src={heroImage}
                            alt="New Collection"
                            className="w-full"/>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center lg:items-start lg:px-24 lg:text-left">
                            <h5 className="mb-8 font-bold text-white">SUMMER 2026</h5>
                            <h1 className="mb-8 text-4xl font-bold text-white lg:text-6xl">NEW COLLECTION</h1>
                            <p className="mb-8 text-xl text-white">We know how large objects will act,<br/>
                            but things on a small scale.</p>

                            <button className="rounded-md bg-green-500 px-10 py-4 font-bold text-white">
                                SHOP NOW
                            </button>
                        </div>

                    </section>
                </SwiperSlide>
                
            </Swiper>






            <section className="flex flex-col items-center px-6 py-16">
                <h2 className="text-2xl font-bold">EDITOR'S PICK</h2>
                <p className="mt-2 text-center text-gray-500">Problems trying to resolve the conflict between</p>

                <div className="mt-10 flex w-full max-w-6xl flex-col gap-4 lg:flex-row">
                    <div className="relative flex-1">
                        <img
                            src={menImage}
                            alt="men"
                            className="h-full w-full object-cover"/>

                        <span className="absolute bottom-6 left-6 bg-white px-8 py-3 font-bold">
                            MEN
                        </span>
                    </div>

                    <div className="relative flex-1">
                        <img
                            src={womenImage}
                            alt="women"
                            className="w-full lg:flex-1"/>
                        <span className="absolute bottom-6 left-6 bg-white px-6 py-3 font-bold">
                            WOMEN
                        </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-4 ">
                        <div className="relative flex-1">
                             <img
                                src={accessoriesImage}
                                alt="accessories"
                                className="w-full"/>
                            <span className="absolute bottom-6 left-6 bg-white px-6 py-3 font-bold">
                                ACCESSORIES
                            </span>
                        </div>
                        <div className="relative flex-1">
                            <img 
                                src={kidsImage}
                                alt="kids"
                                className="w-full"/>
                            <span className="absolute bottom-6 left-6 bg-white px-8 py-3 font-bold">
                                KIDS
                            </span>

                        </div>
           
                    </div>

                </div>
            </section>




            <section className="flex flex-col items-center px-6 py-16">
                <p className="mt-2 text-center text-gray-500">Featured Products</p>
                <h2 className="mt-2 text-2xl font-bold">BESTSELLER PRODUCTS</h2>
                <p className="mt-2 text-center text-gray-500">Problems trying to resolve the conflict between</p>
                <div className="mt-10 flex w-full max-w-6xl flex-col gap-11 lg:flex-row lg:flex-wrap">
                    {products.map((product,index)=>
                        <ProductCard 
                            key={index}
                            image={product}
                            title="Graphic Design"
                            department="English Department"
                            oldPrice="16.48"
                            newPrice="6.48"/>
                    )}
                </div>

            </section>



        <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{clickable:true}}
            className="
                [&_.swiper-pagination-bullet]:w-16
                [&_.swiper-pagination-bullet]:h-2
                [&_.swiper-pagination-bullet]:rounded-none
                [&_.swiper-pagination-bullet]:bg-white
                [&_.swiper-button-next]:text-white
                [&_.swiper-button-prev]:text-white">

                <SwiperSlide>
                    <section className="bg-[#23856D]">
                        <div className="mx-auto flex max-w-6xl flex-col items-center px-6 lg:flex-row">
                            <div className="flex flex-1 flex-col text-white">
                                <h5 className="font-bold">
                                    SUMMER 2026
                                </h5>
                                <h2 className="mt-6 text-6xl font-bold">
                                    Vita Classic <br/> Product
                                </h2>
                                <p className="mt-6">
                                We know how large objects will act. We know <br/> how are objects will act. We know
                                </p>
                                    <div className="mt-6 flex items-center gap-6">
                                        <span className="font-bold">$16.48</span>
                                        <button className="rounded-md bg-[#2DC071] font-bold px-9 py-3">
                                            ADD TO CART
                                        </button>
                                    </div>
                            </div>
                            <div className="flex flex-1 justify-center">
                                <img
                                src={vita}
                                alt="Vita Classic Product"
                                className="w-full"/>
                            </div>

                        </div>
                    </section>
             </SwiperSlide>

            <SwiperSlide>
                    <section className="bg-[#23856D]">
                        <div className="mx-auto flex max-w-6xl flex-col items-center px-6 lg:flex-row">
                            <div className="flex flex-1 flex-col text-white">
                                <h5 className="font-bold">
                                    SUMMER 2026
                                </h5>
                                <h2 className="mt-6 text-6xl font-bold">
                                    Vita Classic <br/> Product
                                </h2>
                                <p className="mt-6">
                                We know how large objects will act. We know <br/> how are objects will act. We know
                                </p>
                                    <div className="mt-6 flex items-center gap-6">
                                        <span className="font-bold">$16.48</span>
                                        <button className="rounded-md bg-[#2DC071] font-bold px-9 py-3">
                                            ADD TO CART
                                        </button>
                                    </div>
                            </div>
                            <div className="flex flex-1 justify-center">
                                <img
                                src={vita}
                                alt="Vita Classic Product"
                                className="w-full"/>
                            </div>

                        </div>
                    </section>
            </SwiperSlide>

        </Swiper>






            <section>
                <div className="mx-auto flex max-w-6xl flex-col items-center lg:flex-row">
                    <div className="flex flex-1 justify-center">
                        <img
                            src={universe}
                            alt="universe"
                            className="w-full"/>
                    </div>
                    <div className="flex flex-col flex-1 lg:pl-20">
                        <h5 className="text-gray-400 font-bold">
                            SUMMER 2026
                        </h5>
                        <h2 className="mt-6 text-4xl font-bold ">
                            Part of the Neural <br/> Universe
                        </h2>
                        <p className="mt-6 text-gray-500 font-bold">
                            We know how large objects will act, <br/> but things on a small scale.
                        </p>
                        <div className="mt-6 flex gap-3">
                            <button className="bg-[#2DC071] rounded-md text-white font-bold px-10 py-3">
                                BUY NOW
                            </button>
                            <button className="text-[#2DC071] rounded-md border-2 border-[#2DC071] font-bold px-10 py-3">
                                READ MORE
                            </button>
                        </div>
                    </div>

                </div>
            </section>
            



            <section className="py-20 px-8">
                    <div className="flex flex-col">
                        <div className="flex flex-col items-center text-center">
                            <h5 className="font-bold text-[#23A6F0]">
                                Practice Advice
                            </h5>
                            <h2 className="font-bold mt-3 text-4xl">
                                Featured Posts
                            </h2>
                            <p className="mt-3 font-bold text-gray-400 text-center">
                                Problems trying to resolve the conflict between <br/>
                                the two major realms of Classical physics: Newtonian mechanics 
                            </p>

                        </div>

                        <div className="flex flex-col lg:flex-row justify-center gap-5 mt-20">
                            {posts.map((post,index)=>
                            <Post
                            key={index}
                            image={post.image}
                            title={post.title}
                            subtitle={post.subtitle}
                            description={post.description} />)}

                        </div>
                    </div>
            </section>


        </main>
    )
}

export default HomePage;
