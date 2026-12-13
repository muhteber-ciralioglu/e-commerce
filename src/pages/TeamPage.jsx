import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

import innovation1 from "../assets/innovation1.png";
import innovation2 from "../assets/innovation2.png";
import innovation3 from "../assets/innovation3.png";
import innovation4 from "../assets/innovation4.png";
import innovation5 from "../assets/innovation5.png";
import member1 from "../assets/member1.png";
import member2 from "../assets/member2.png";
import member3 from "../assets/member3.png";
import member4 from "../assets/member4.png";
import member5 from "../assets/member5.png";
import member6 from "../assets/member6.png";
import member7 from "../assets/member7.png";
import member8 from "../assets/member8.png";
import member9 from "../assets/member9.png";
import MemberCard from "../components/MemberCard";


function TeamPage(){

     const teamMembers = [
    {
      id: 1,
      name: "Gökhan Özdemir",
      job: "Project Manager",
      image: member1,
    },
    {
      id: 2,
      name: "Muhteber Çıralıoğlu",
      job: "Full Stack Developer",
      image: member2,
    },
    {
      id: 3,
      name: "Username",
      job: "Profession",
      image: member3,
    },
    {
      id: 4,
      name: "Username",
      job: "Profession",
      image: member4,
    },
    {
      id: 5,
      name: "Username",
      job: "Profession",
      image: member5,
    },
    {
      id: 6,
      name: "Username",
      job: "Profession",
      image: member6,
    },
    {
      id: 7,
      name: "Username",
      job: "Profession",
      image: member7,
    },
    {
      id: 8,
      name: "Username",
      job: "Profession",
      image: member8,
    },
    {
      id: 9,
      name: "Username",
      job: "Profession",
      image: member9,
    },
  ];

  return (
    <main>
    
      <section className="flex flex-col items-center px-6 py-12 text-center">
        <h5 className="mb-4 text-base font-bold text-[#737373]">
          WHAT WE DO
        </h5>

        <h1 className="mb-5 text-4xl font-bold text-[#252B42] lg:text-6xl">
          Innovation tailored for you
        </h1>

        <div className="flex items-center gap-3 text-sm font-bold">
          <span className="text-[#252B42]">Home</span>
          <span className="text-[#BDBDBD]">&gt;</span>
          <span className="text-[#737373]">Team</span>
        </div>
      </section>

    
      <section className="flex w-full flex-col lg:flex-row">
        
        <div className="lg:w-1/2 pr-1 py-1">
          <img
            src={innovation1}
            alt="Team"
            className="h-full w-full object-cover"
          />
        </div>

        
        <div className="flex flex-wrap lg:w-1/2">
          <div className="w-1/2 p-1">
            <img
              src={innovation2}
              alt="Team member"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="w-1/2 p-1">
            <img
              src={innovation3}
              alt="Team member"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="w-1/2 p-1">
            <img
              src={innovation4}
              alt="Team member"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="w-1/2 p-1">
            <img
              src={innovation5}
              alt="Team member"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1050px] flex-col items-center px-6 py-20">
        <h2 className="mb-16 text-center text-4xl font-bold text-[#252B42]">
          Meet Our Team
        </h2>

        <div className="flex w-full flex-wrap justify-center gap-x-8 gap-y-16">
            {teamMembers.map((member)=>(
                <MemberCard
                key={member.id}
                image={member.image} 
                name={member.name} 
                profession={member.job}/>
            ))}
        </div>
      </section>

    
      <section className="flex flex-col items-center px-6 py-20 text-center">
        <h2 className="text-4xl font-bold text-[#252B42]">
          Start your 14 days free trial
        </h2>

        <p className="mt-7 max-w-[450px] text-sm text-[#737373]">
          Met minim Mollie non desert Alamo est sit cliquey dolor do met
          sent.
        </p>

        <button className="mt-8 rounded-md bg-[#23A6F0] px-10 py-4 font-bold text-white">
          Try it free now
        </button>

        <div className="mt-8 flex gap-6 text-xl text-[#23A6F0]">
          <FaTwitter />
          <FaFacebook />
          <FaInstagram />
          <FaLinkedin />
        </div>
      </section>
    </main>
  );
}

export default TeamPage;