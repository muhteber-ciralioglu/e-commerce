import { Clock, ChartArea,ChevronRight  } from "lucide-react";

function Post({image,title,subtitle,description}){

    return(
        <div className="flex flex-col bg-white shadow-md">
            <div className="relative">
                <img
                src={image}
                alt="title"
                className="w-full"/>
                <span className="absolute left-5 top-5 rounded bg-[#E74040] text-white text-sm font-bold px-3 py-1 ">
                    NEW
                </span>
            </div>

            <div className="flex flex-col px-6 py-6">
                <div className="flex gap-4 text-sm">
                    <span className="text-[#8EC2F2]">Google</span>
                    <span className="text-[#737373]">Trending</span>
                    <span className="text-[#737373]">New</span>
                </div>
                <h3 className="mt-3 text-xl text-[#252B42]">
                    {title}<br/>{subtitle}
                </h3>
                <p className="mt-3  w-[250px] text-sm text-[#737373]">
                    {description}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-[#737373]">
                    <div className="flex items-center gap-1">
                        <Clock
                            size={16}
                            className="text-[#23A6F0]"/>
                        <span>22 April 2021</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <ChartArea
                        size={16}
                        className="text-[#23856D]" />
                         <span>10 comments</span>
                    </div>
                    
                </div>
                <div className="mt-5 flex items-center gap-2 font-bold text-[#737373]">
                    <span>Learn More</span>
                    <ChevronRight
                    size={20}
                    className="text-[#23A6F0]"/>
                </div>
                
            </div>


        </div>


    )
}

export default Post;