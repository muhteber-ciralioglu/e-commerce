import aboutUs from "../assets/aboutUs.png";
import member1 from "../assets/member1.png";
import member2 from "../assets/member2.png";
import member3 from "../assets/member3.png";
import Brands from "../components/Brands";
import MemberCard from "../components/MemberCard";
import {Play} from "lucide-react";
import videoImage from "../assets/videoImage.png";
import aboutPage from "../assets/aboutpage.png"


function AboutPage(){
const members = [
    {
          id: 1,
          name: "Username",
          job: "Profession",
          image: member1,
        },
        {
          id: 2,
          name: "Username",
          job: "Profession",
          image: member2,
        },
        {
          id: 3,
          name: "Username",
          job: "Profession",
          image: member3,
        }
]
    return(

        <main>
            <section className="w-full">
                <div className="mx-auto flex max-w-[1050px] flex-col items-center px-6 py-16 lg:flex-row lg:py-20">
                    <div className="flex w-full flex-col lg:w-1/2 ">
                        <h3 className="text-[#252B42]  font-bold">ABOUT COMPANY</h3>
                        <h1 className="text-[#252B42] text-4xl font-bold mt-10">ABOUT US</h1>
                        <p className="font-bold max-w-[380px] text-xl text-[#737373] mt-10">We know how large objects will act, 
but things on a small scale</p>
                        <button className="rounded-md px-4 py-4 bg-[#23A6F0] text-white mt-10">Get Quote Now</button>

                    </div>
                    <div className="mt-12 flex w-full justify-center lg:mt-0 lg:w-1/2">
                        <img
                        src={aboutUs}
                        alt="aboutUs"
                        className="w-full max-w-[500px] object-contain"/>
                    </div>
                </div>
            </section>

            <section className="w-full">
                <div className="mx-auto flex max-w-[1050px] flex-col gap-8 py-16 lg:flex-row lg:items-center lg:py-20">
                    <div>
                        <h5 className="mb-6 text-sm text-[#E74040] font-bold">Problems trying</h5>
                        <p className="max-w-[400px] text-2xl text-[#252B42] font-bold">Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.</p>
                    </div>
                    <div className="flex w-full lg:w-1/2">
                        <p className="max-w-[500px] text-sm leading-6 text-[#737373] font-bold">Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics </p>
                    </div>
                </div>
            </section>

            <section className="w-full">
                <div className="mx-auto flex max-w-[1050px] flex-col items-center gap-14 px-6 py-16 lg:flex-row lg:justify-between lg:py-20">
                    <div className="flex flex-col items-center">
                        <h1 className="font-bold text-5xl text-[#252B42]">15K</h1>
                        <p className="mt-3 text-[#737373] font-bold">Happy Customers</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <h1 className="text-5xl font-bold text-[#252B42]">150K</h1>
                        <p className="mt-3 text-[#737373] font-bold">Monthly Visitors</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <h1 className="text-5xl font-bold text-[#252B42]">15</h1>
                        <p className="mt-3 text-[#737373] font-bold">Countries  Worldwide</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <h1 className="text-5xl font-bold text-[#252B42]">100+</h1>
                        <p className="mt-3 text-[#737373] font-bold">Top Partners</p>
                    </div>
                </div>
            </section>

            <section className="mx-auto flex max-w-[1050px] flex-col items-center px-6 py-20">
                <h2 className="mb-16 text-center text-4xl font-bold text-[#252B42]">
                Meet Our Team
                </h2>
                <p className="mb-14 max-w-[470px] text-center text-sm font-bold text-[#737373]">Problems trying to resolve the conflict between 
the two major realms of Classical physics: Newtonian mechanics </p>

                <div className="flex w-full flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-between">
                    {members.map((member)=>(
                        <MemberCard
                        key={member.id}
                        image={member.image} 
                        name={member.name} 
                        profession={member.job}/>
                    ))}
                </div>
            </section>

            <section className="w-full bg-[#FAFAFA]">
                <div className="mx-auto flex max-w-[1050px] flex-col items-center px-6 py-20">
                    <h2 className="mb-8 text-center text-4xl text-[#252B42] font-bold">Big Companies Are Here</h2>
                    <p className="mb-14 max-w-[500px] text-center text-sm font-bold text-[#737373]">Problems trying to resolve the conflict between <br/>
the two major realms of Classical physics: Newtonian mechanics </p>
                    <Brands/>
                    
                </div>
            </section>

            <section className="w-full">
                <div className="mx-auto flex max-w-[1050px] justify-center px-6 py-20">
                    <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl">
                        <img
                        src={videoImage}
                        alt="About video"
                        className="h-[320px] w-full object-cover lg:h-[540px]"/>
                        <button
                        type="button"
                        aria-label="Play video"
                        className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-[#23A6F0] text-white">
                            <Play size={25} fill="white"/>
                        </button>

                    </div>

                </div>
                
            </section>

            <section className="flex w-full flex-col  lg:flex-row">
                <div className="flex w-full items-center justify-center bg-[#2A7CC7] px-10 py-20 lg:w-[65%] lg:py-0">
                <div className=" flex max-w-[430px] flex-col items-center text-center lg:items-start lg:text-left">
                    <h5 className="mb-6 font-bold text-white">WORK WITH US</h5>
                    <h2 className="mb-6 text-4xl font-bold text-white">Now Let&apos;s grow Yours</h2>
                    <p className="mb-6 text-sm leading-6 text-white"> The gradual accumulation of information about
        atomic and small-scale behavior during the
        first quarter of the 20th century.</p>
        <button className="rounded-md border border-white px-8 py-3 font-bold text-white">
                    Button
        </button>

                </div>

                </div>

                <div className="hidden lg:block lg:h-full lg:w-[35%] lg:overflow-hidden">
                <img src={aboutPage}
                alt="Work with us"
                className="h-full w-full object-cover object-center"/>

                </div>

            </section>

        </main>
    )
}

export default AboutPage;