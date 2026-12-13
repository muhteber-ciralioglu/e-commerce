import {FaTwitter,FaFacebook, FaInstagram,FaLinkedin} from "react-icons/fa";
import {FiPhone, FiMapPin, FiMail,FiArrowDown} from "react-icons/fi";

import contactImage from "../assets/contact.png";

function ContactPage() {
  return (
    <main>

      <section className="flex flex-col items-center px-8 py-16 lg:flex-row lg:justify-between lg:px-24 lg:py-20">

        <div className="flex flex-col items-center text-center lg:w-1/2 lg:items-start lg:text-left">

          <h5 className="mb-5 text-sm font-bold text-[#252B42]">
            CONTACT US
          </h5>

          <h1 className="mb-8 text-4xl font-bold text-[#252B42] lg:text-6xl">
            Get in touch
            <br />
            today!
          </h1>

          <p className="mb-8 max-w-[330px] text-base text-[#737373]">
            We know how large objects will act,
            <br className="hidden lg:block" />
            but things on a small scale
          </p>

          <div className="mb-8 flex flex-col gap-2 font-bold text-[#252B42]">
            <p>Phone : +451 215 215</p>
            <p>Fax : +451 215 215</p>
          </div>

          <div className="flex gap-5 text-xl text-[#252B42]">
            <FaTwitter />
            <FaFacebook />
            <FaInstagram />
            <FaLinkedin />
          </div>

        </div>

        <div className="mt-14 flex justify-center lg:mt-0 lg:w-1/2">
          <img
            src={contactImage}
            alt="Contact"
            className="w-full max-w-[520px] object-contain"
          />
        </div>

      </section>

      <section className="flex flex-col items-center px-6 py-20">

        <div className="mb-16 flex flex-col items-center text-center">
          <h6 className="mb-3 text-xs font-bold text-[#252B42]">
            VISIT OUR OFFICE
          </h6>

          <h2 className="text-3xl font-bold text-[#252B42] lg:text-4xl">
            We help small businesses
            <br />
            with big ideas
          </h2>
        </div>

        <div className="flex w-full max-w-[1050px] flex-col items-stretch lg:flex-row lg:items-center">

          <div className="flex min-h-[340px] flex-1 flex-col items-center justify-center px-6 py-12 text-center">

            <FiPhone className="mb-6 text-6xl text-[#23A6F0]" />

            <p className="font-bold text-[#252B42]">
              georgia.young@example.com
            </p>

            <p className="mb-4 font-bold text-[#252B42]">
              georgia.young@ple.com
            </p>

            <h5 className="mb-5 font-bold text-[#252B42]">
              Get Support
            </h5>

            <button className="rounded-full border border-[#23A6F0] px-7 py-3 font-bold text-[#23A6F0]">
              Submit Request
            </button>

          </div>

          <div className="flex min-h-[400px] flex-1 flex-col items-center justify-center bg-[#252B42] px-6 py-16 text-center text-white">

            <FiMapPin className="mb-6 text-6xl text-[#23A6F0]" />

            <p className="font-bold">
              georgia.young@example.com
            </p>

            <p className="mb-4 font-bold">
              georgia.young@ple.com
            </p>

            <h5 className="mb-5 font-bold">
              Get Support
            </h5>

            <button className="rounded-full border border-[#23A6F0] px-7 py-3 font-bold text-[#23A6F0]">
              Submit Request
            </button>

          </div>

          <div className="flex min-h-[340px] flex-1 flex-col items-center justify-center px-6 py-12 text-center">

            <FiMail className="mb-6 text-6xl text-[#23A6F0]" />

            <p className="font-bold text-[#252B42]">
              georgia.young@example.com
            </p>

            <p className="mb-4 font-bold text-[#252B42]">
              georgia.young@ple.com
            </p>

            <h5 className="mb-5 font-bold text-[#252B42]">
              Get Support
            </h5>

            <button className="rounded-full border border-[#23A6F0] px-7 py-3 font-bold text-[#23A6F0]">
              Submit Request
            </button>

          </div>

        </div>
      </section>

      <section className="flex flex-col items-center px-6 py-16 text-center">

        <FiArrowDown className="mb-7 text-5xl text-[#23A6F0]" />

        <h6 className="mb-4 text-xs font-bold text-[#252B42]">
          WE CAN'T WAIT TO MEET YOU
        </h6>

        <h2 className="mb-7 text-4xl font-bold text-[#252B42] lg:text-5xl">
          Let&apos;s Talk
        </h2>

        <button className="rounded-md bg-[#23A6F0] px-10 py-4 font-bold text-white">
          Try it free now
        </button>

      </section>

    </main>
  );
}

export default ContactPage;