import React, { useState, useEffect, use } from "react";
import { NavBar } from "../components/Navbar";
import Login from "../modal/login";
import Sell from "../modal/sell";
import { CiMenuBurger } from "react-icons/ci";
import { CategoriesBlock } from "../components/Categories";
import { categories } from "../data/categories";
import { Heart, MessageCircle, Phone, MapPin } from "lucide-react";
import { Button } from "flowbite-react";
import Card from "../components/cards/cards";
import {Footer} from "../components/Footer";

import axios from "axios";
import { ItemContext } from "../components/Context/item";
import { fetchFromFirestore } from "../firebase/firebase";

const Home: React.FC = () => {
  const [products, setproducts] = useState<any[]>([]);
  const [openModal, setModal] = useState(false);
  const [openModelSell, setModelSell] = useState(false);

  const toggleModal = () => {
    setModal(!openModal);
  };
  const toggleModalSell = () => {
    setModal(!openModelSell);
  };
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products/category/random")
      .then((res) => {
        setproducts(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const itemsctx = ItemContext();

  useEffect(() => {
    const getItems = async () => {
      const data = await fetchFromFirestore();
      itemsctx?.setItems(data);
    };
    getItems();
  }, []);

  useEffect(()=>{
    console.log("updated items:", itemsctx.items)
  },[itemsctx.items])
  return (
    <>
      <NavBar toggleModal={toggleModal} setModelSell={setModelSell} />
      <Login
        toggleModal={toggleModal}
        openModal={openModal}
        toggleModalSell={toggleModalSell}
      />
      <Sell setItems={itemsctx} toggleModalSell={toggleModalSell} openModelSell={openModelSell} />
      <div className="bg-white h-full w-screen pt-20 pl-20  shadow-sm">
        <div className="bg-white p-2 flex justify-around">
          <div className="flex justify-around bg-blue-600 text-white font-bold rounded-4xl px-4 py-2 drop-shadow-0">
            <CiMenuBurger className="text-xl text-white mr-2 font-bold" />
            <h1>All Categories</h1>
          </div>
          <CategoriesBlock data={"Cars"} />
          <CategoriesBlock data={"Motorcycles"} />
          <CategoriesBlock data={"Mobile Phones"} />
          <CategoriesBlock data={"For Sale: Houses & Apartments"} />
          <CategoriesBlock data={"beds-wardrobes"} />
          <CategoriesBlock data={"TVs, Video - Audio"} />
        </div>
      </div>
      <div>
        <div className="flex flex-wrap gap-8 px-44 py-20 justify-start">
          {categories.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center cursor-pointer"
            >
              <div className="w-36 h-36 bg-gray-100 rounded-xl flex items-center justify-center hover:shadow-lg transition duration-300">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-contain"
                />
              </div>

              <div className="w-20">
                <p className="mt-3 text-sm leading-4 font-medium text-center">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-8 px-44 py-20 justify-start">
          <h1 className="text-xl font-medium">Fresh recommendations</h1>
        </div>
        <Card items={(itemsctx).items || []} />
      </div>

      <Footer/>
    </>
  );
};

export default Home;
