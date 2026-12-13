import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";


function MemberCard({image, name, profession}){

     return (
          <div className="flex w-full flex-col items-center text-center md:w-[45%] lg:w-[30%]">
            <img
              src={image}
              alt={name}
              className="h-[230px] w-full object-cover"
            />

            <h5 className="mt-7 font-bold text-[#252B42]">
              {name}
            </h5>

            <p className="mt-2 text-sm font-bold text-[#737373]">
              {profession}
            </p>

            <div className="mt-3 flex gap-5 text-[#23A6F0]">
              <FaFacebook />
              <FaInstagram />
              <FaTwitter />
              <FaLinkedin />
            </div>
          </div>
        );
  }

export default MemberCard;
