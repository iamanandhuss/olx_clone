import React, { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { collection, getDocs } from "firebase/firestore";
import type { DocumentData } from "firebase/firestore";

import { fireStore } from "../../firebase/firebase";

type Product = {
  id: string;
  title?: string;
  category?: string;
  price?: number;
  description?: string;
  UserId?: string;
  UserName?: string;
  CreatedAt?: string;
};

type ItemContextType = {
  items: Product[];
  setItems: React.Dispatch<React.SetStateAction<Product[]>>;
};

const Context = createContext<ItemContextType | null>(null);

export const ItemContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error("ItemContext must be used inside ItemContextProvider");
  }

  return context;
};

type ProviderProps = {
  children: ReactNode;
};

export const ItemContextProvider: React.FC<ProviderProps> = ({ children }) => {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    const fetchItemsFromFirestore = async () => {
      try {
        const productCollection = collection(fireStore, "products");

        const productSnapshot = await getDocs(productCollection);

        const productsList: Product[] = productSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setItems(productsList);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };

    fetchItemsFromFirestore();
  }, []);

  return (
    <Context.Provider value={{ items, setItems }}>{children}</Context.Provider>
  );
};
