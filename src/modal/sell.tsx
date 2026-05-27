import { Modal, ModalBody } from "flowbite-react";
import { useState } from "react";
import Input from "../components/input/input";
import { UserAuth } from "../components/Context/Auth";
import { fetchFromFirestore, fireStore } from "../firebase/firebase";
import { addDoc, collection } from "firebase/firestore";
import fileUpload from "../assets/fileUpload.svg";
import loading from "../assets/loading.gif";
import close from "../assets/close.svg";
import firebase from "firebase/compat/app";

const Sell: React.FC<{
  toggleModalSell: any;
  openModelSell: boolean;
  setItems: any;
}> = ({ toggleModalSell, openModelSell, setItems }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const auth = UserAuth();

  const handleImageUpload=(event)=>{
    if(event.target.files) setImage(event.target.files[0])
  }


  const handleSubmit = async (event: any) => {
    event.preventDefault();

    if (!auth?.user) {
      alert("please login to continue");
      setSubmitting(true);
      return;
    }

    setSubmitting(true);

    const readImageAsDataUrl = (file: File): Promise<string> => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onloadend = () => {
          const imageUrl = reader.result as string;

          localStorage.setItem(`image_${file.name}`, imageUrl);

          resolve(imageUrl);
        };

        reader.onerror = () => {
          reject("Error reading file");
        };
        reader.readAsDataURL(file);
      });
    };

    let imageUrl = "";
    if (image) {
      try {
        imageUrl = await readImageAsDataUrl(image);
      } catch (error) {
        console.log(error);
        alert("failed to fetch image");
        return;
      }
    }

    const trimmedTitle = title.trim();
    const trimmedCategory = category.trim();
    const trimedPrice = price.trim();
    const trimedDiscription = description.trim();

    if (
      !trimmedTitle ||
      !trimmedCategory ||
      !trimedPrice ||
      !trimedDiscription
    ) {
      alert("All Fields are required");
      setSubmitting(true);
      return;
    }
    try {
  console.log("Adding document...");

  await addDoc(collection(fireStore, "products"), {
    title,
    category,
    imageUrl,
    price,
    description,
    UserId: auth.user?.uid,
    UserName: auth.user?.displayName || "Anonymous",
    CreatedAt: new Date().toDateString(),
  });

  console.log("Document added successfully");

  const datas = await fetchFromFirestore();

  console.log("Fetched data:", datas);

  setItems(datas);

  toggleModalSell();
} catch (error) {
  console.log("FULL ERROR:", error);

  alert("failed to add items to firebase");
} finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Modal
        theme={{
          content: {
            base: "relative w-full p-4 md:h-auto",
            inner:
              "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700",
          },
        }}
        onClick={toggleModalSell}
        show={openModelSell}
      >
        <ModalBody
          className="bg-white h-96 p-0 rounded-md"
          onClick={(event) => event.stopPropagation()}
        >
          <img
            onClick={() => {
              toggleModalSell();
              setImage(null);
            }}
            className="w-6 absolute z-10 top-6 right-8 cursor-pointer"
            src={close}
            alt=""
          />

          <div className="p-6 pl-8 pr-8 pb-8">
            <p className="font-bold text-lg mb-3">Sell Item</p>

            <form onSubmit={handleSubmit}>
              <Input setInput={setTitle} placeholder="Title" />
              <Input setInput={setCategory} placeholder="category" />
              <Input setInput={setPrice} placeholder="Price" />
              <Input setInput={setDescription} placeholder="Description" />

              <div className="pt-2 w-full relative">
                {image ? (
                  <div className="relative h-40 sm:h-60 w-full flex justify-center border-2 border-black border-solid rounded-md overflow-hidden">
                    <img
                      className="object-contain"
                      src={URL.createObjectURL(image)}
                      alt=""
                    />
                  </div>
                ) : (
                  <div className="relative h-40 sm:h-60 w-full border-2 border-black border-solid rounded-md">
                    <input
                      onChange={handleImageUpload}
                      type="file" 
                      className="absolute inset-10 h-full w-full opacity-0 cursor-pointer z-30"
                      required
                    />

                    <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] flex flex-col items-center">
                      <img className="w-12" src={fileUpload} alt="" />
                      <p className="text-center text-sm pt-2">
                        Click to upload images
                      </p>
                      <p className="text-center text-sm pt-2">SVG, PNG, JPG</p>
                    </div>
                  </div>
                )}
              </div>

              {submitting ? (
                <div className="w-full flex h-14 justify-center pt-4 pb-2">
                  <img className="w-32 object-cover" src={loading} alt="" />
                </div>
              ) : (
                <div className="w-full pt-2">
                  <button
                    className="w-full p-3 rounded-lg text-white"
                    style={{ backgroundColor: "#002f34" }}
                  >
                    {" "}
                    Sell Item{" "}
                  </button>
                </div>
              )}
            </form>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default Sell;
