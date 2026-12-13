import marka1 from "../assets/marka1.png";
import marka2 from "../assets/marka2.png";
import marka3 from "../assets/marka3.png";
import marka4 from "../assets/marka4.png";
import marka5 from "../assets/marka5.png";
import marka6 from "../assets/marka6.png";


function Brands(){

    return(
         <section className="bg-[#FAFAFA]">

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-12 px-6 py-14 lg:flex-row">

          <img 
          src={marka1}
          alt="marka1"
          />
           <img 
          src={marka2}
          alt="marka2"
          />
           <img 
          src={marka3}
          alt="marka3"
          />
           <img 
          src={marka4}
          alt="marka4"
          />
           <img 
          src={marka5}
          alt="marka5"
          />
           <img 
          src={marka6}
          alt="marka6"
          />

        </div>

      </section>

    )
}

export default Brands;
