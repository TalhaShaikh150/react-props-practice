import ford from "../assets/ford.png";

const Hero = (props) => {
  return (
    <>
      <div className="h-[80vh] flex items-center justify-center gap-10 ">
        <div className="flex flex-col items-center justify-center">
          <h1 className="text-7xl text-[#333333c7] uppercase font-semibold leading-none">
            {props.brandName}
          </h1>
          <h1 className="text-[5em] leading-none text-[#333333c7] uppercase font-semibold tracking-wider">
            {props.carName}
          </h1>
          <img
            src={props.carImage}
            width={800}
            alt=""
            className="mt-[-6em] 2xl:w-[1000px]"
          />

          <div className="flex gap-10">
            <button className="bg-[#314559] text-white px-15 py-3 rounded-sm text-xl cursor-pointer hover:scale-105 hover:bg-[#0e1318] transition-all duration-200 ">
              Rent Now
            </button>
            <button className="border-[#314559] border text-[#314559] px-15 py-3 rounded-sm text-xl cursor-pointer hover:scale-105 hover:bg-[#0e1318] hover:text-white transition-all duration-200 ">
              Details
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
