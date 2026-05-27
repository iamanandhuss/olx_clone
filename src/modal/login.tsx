import React from "react";
import { Modal, ModalBody, Carousel } from "flowbite-react";
import { X, Smartphone } from "lucide-react";
import {signInWithPopup} from "firebase/auth"
import { auth,provider } from "../firebase/firebase";
import love from "../assets/love.png";
import guitar from "../assets/guitar.png";
import avatar from "../assets/avatar.png";

type Props = {
  openModal: boolean;
  toggleModal: () => void;
};

const Login: React.FC<Props> = ({
  openModal,
  toggleModal,
}) => {
    const handleClick=async()=>{
        try {
          const result=await signInWithPopup(auth,provider)
          toggleModal()
          console.log('user',result.user)
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <Modal
      show={openModal}
      onClose={toggleModal}
      size="md"
      popup
      dismissible
      theme={{
        content: {
          base: "relative w-full p-4 md:h-auto",
          inner:
            "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow",
        },
      }}
    >
      <ModalBody className="p-0">
        <div className="relative bg-white rounded-lg px-6 pt-6 pb-10">

          <button
            onClick={toggleModal}
            className="absolute right-5 top-5 z-50"
          >
            <X
              size={38}
              className="text-[#002f34]"
            />
          </button>

          <Carousel
            slide={false}
            indicators
            theme={{
              indicators: {
                active: {
                  off: "bg-gray-300",
                  on: "bg-blue-600",
                },

                base: "h-2 w-2 rounded-full",

                wrapper:
                  "absolute bottom-0 left-1/2 flex -translate-x-1/2 space-x-3",
              },

              scrollContainer: {
                base:
                  "flex h-full snap-mandatory overflow-y-hidden overflow-x-scroll scroll-smooth",

                snap: "snap-x",
              },

              control: {
                base:
                  "inline-flex items-center justify-center bg-transparent",

                icon: "w-8 h-8 text-gray-400",
              },
            }}
            className="h-[320px]"
          >
            <div className="flex flex-col items-center justify-center h-full">
              <img
                className="w-28 mb-6"
                src={guitar}
                alt="Slide 1"
              />

              <p className="w-72 text-center text-2xl font-semibold leading-8 text-[#002f34]">
                Help us become one of the safest places to buy and sell
              </p>
            </div>

            <div className="flex flex-col items-center justify-center h-full">
              <img
                className="w-28 mb-6"
                src={love}
                alt="Slide 2"
              />

              <p className="w-72 text-center text-2xl font-semibold leading-8 text-[#002f34]">
                Close deals from the comfort of your home
              </p>
            </div>

            <div className="flex flex-col items-center justify-center h-full">
              <img
                className="w-28 mb-6"
                src={avatar}
                alt="Slide 3"
              />

              <p className="w-72 text-center text-2xl font-semibold leading-8 text-[#002f34]">
                Keep all your favorites in one place
              </p>
            </div>
          </Carousel>

          <div className="mt-8 space-y-4">

            <button onClick={handleClick} className="w-full border-2 border-[#002f34] rounded-md py-4 flex items-center justify-center gap-3 text-[#002f34] font-semibold text-lg hover:bg-gray-50 transition">
              <Smartphone size={24} />
              Continue with phone
            </button>

            <button className="w-full border rounded-md py-4 flex items-center justify-center gap-3 text-[#002f34] font-medium text-lg hover:bg-gray-50 transition">
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-6 h-6"
              />

              Continue with Google
            </button>
          </div>

          <div className="text-center mt-6 text-lg font-semibold">
            OR
          </div>

          <div className="text-center mt-5">
            <button className="font-bold underline text-lg text-[#002f34]">
              Login with Email
            </button>
          </div>

          <div className="mt-16 text-center px-5">
            <p className="text-gray-500 text-sm">
              All your personal details are safe with us.
            </p>

            <p className="text-gray-500 text-sm mt-5 leading-6">
              If you continue, you are accepting OLX Terms and
              Conditions and Privacy Policy
            </p>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};

export default Login;