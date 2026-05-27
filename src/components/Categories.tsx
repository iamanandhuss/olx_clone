import React from "react"


export const CategoriesBlock:React.FC<{data:string}>=({data})=>{
    return(
        <>
        <div className="flex justify-around bg-white text-black font-sans rounded-4xl px-4 py-2 border border-gray-400 drop-shadow-0">
            <h1>{data}</h1>
          </div>
        </>
    )
}