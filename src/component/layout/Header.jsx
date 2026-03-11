import { MdMenu, MdApps } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { MdMic } from "react-icons/md";
import { IoIosVideocam } from "react-icons/io";
import { FaBell } from "react-icons/fa";
import { RiAccountCircleLine } from "react-icons/ri";

const Header = () => {
  return (
    <header className="flex justify-between gap-4 px-4 h-14">
      {/*sol logo*/}
      <div className="flex items-center gap-3">
        <button className="p-2 hover:bg-zinc-400 rounded-full transition-colors duration-200">
          <MdMenu className="text-xl md:text-2xl" />
        </button>
        <button className="flex items-center gap-1">
          <img src="./youtube.png" alt="" className="w-8" />
          <span className="text-xl font-bold tracking-tight max-sm:hidden">
            YouTube
          </span>
        </button>
      </div>

      {/*orta arama*/}
      <div className="flex-1 max-w-[728px] mx-4 justify-center items-center">
        <form className="flex w-full max-w-[640px] items-center">
          <div className="flex flex-1">
            <input
              type="text"
              className="w-full h-10 px-4 bg-[#121212] border border-zinc-400 rounded-l-full text-white outline-none"
              placeholder="Ara"
            />
            <button className="w-16 h-10 bg-[#222222] border border-zinc-400 rounded-r-full flex justify-center hover:bg-zinc-700 transition ">
              <CiSearch className="text-xl text-white" />
            </button>
          </div>
          <button className="ml-2 p-2 bg-[#181818] hover:bg-grey transition rounded-full max-sm:hidden">
            <MdMic />
          </button>
        </form>
      </div>

      {/*sol icon*/}
      <div className="flex items-center gap-2">
        <button className="icon max-sm:hidden">
          <IoIosVideocam className="text-2xl" />
        </button>
        <button className="icon max-sm:hidden">
          <MdApps className="text-2xl" />
        </button>
        <button className="icon relative">
          <FaBell className="text-2xl" />
          <span className="absolute -top-1 -right-1 bg-red-600 text-xs rounded-full size-5 grid place-items-center font-bold">
            3
          </span>
        </button>
        <button className="icon ">
          <RiAccountCircleLine className="text-2xl" />
        </button>
      </div>
    </header>
  );
};

export default Header;
