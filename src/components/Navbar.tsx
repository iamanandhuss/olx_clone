import AppIcon from "../assets/AppIcon.png";
import { CiLocationOn } from "react-icons/ci";
import { IoIosArrowForward } from "react-icons/io";
import { CgSearch } from "react-icons/cg";
import { RiChat1Line } from "react-icons/ri";
import { CiHeart } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { SellButton } from "../components/sellButton";
import { UserAuth } from "../components/Context/Auth";

import { IoIosNotificationsOutline } from "react-icons/io";

export const NavBar: React.FC<{ toggleModal: any; setModelSell: any }> = ({
  toggleModal,
  setModelSell,
}) => {
  const auth = UserAuth();
  return (
    <>
      <div className="w-screen h-20 bg-blue-50 flex px-5 items-center">
        <div>
          <img src={AppIcon} alt="appIcon" />
        </div>
        <div className="h-13 border border-gray-400 w-95 rounded-4xl bg-white flex items-center p-6 relative m-2">
          <CiLocationOn className="text-xl text-blue-700 font-bold" />
          <h1 className="pl-2 font-bold">india</h1>
          <IoIosArrowForward className="text-3xl text-gray-400 absolute right-8" />
        </div>
        <div className="h-13 border border-gray-400 w-full rounded-4xl bg-white flex items-center justify-between pl-6 pr-2">
          <div>
            <input
              type="text"
              placeholder="Search"
              className="border-none outline-none"
            />{" "}
          </div>
          <div className="bg-blue-500 h-10 w-14 flex items-center justify-center right-10 rounded-3xl left-0">
            <CgSearch className="text-white text-3xl" />
          </div>
        </div>

        <div className="flex items-center gap-8 text-gray-700 m-4">
          {/* Wishlist */}
          <div className="flex flex-col items-center cursor-pointer hover:text-black">
            <CiHeart className="text-2xl" />
            <h1 className="text-sm font-medium">Wishlist</h1>
          </div>

          {/* Chat */}
          <div className="flex flex-col items-center cursor-pointer hover:text-black">
            <RiChat1Line className="text-2xl" />
            <h1 className="text-sm font-medium">Chat</h1>
          </div>

          {/* login */}
          {!auth?.user ? (
            <div
              onClick={toggleModal}
              className="flex flex-col items-center cursor-pointer hover:text-black"
            >
              <CiUser className="text-2xl" />
              <h1 className="text-sm font-medium">Login</h1>
            </div>
          ) : (
            <div className="flex flex-col items-center cursor-pointer hover:text-black">
              <div className="w-8 h-8 rounded-full bg-gray-300"></div>
              <h1 className="text-sm font-medium">{auth.user?.displayName?.slice(0,7)}</h1>
            </div>
          )}

          {/* Sell Button */}
          <SellButton setModelSell={setModelSell} />

          {/* Notification */}
          <div className="cursor-pointer hover:text-black">
            <IoIosNotificationsOutline className="text-3xl" />
          </div>
        </div>
      </div>
    </>
  );
};
