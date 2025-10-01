import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Link } from "react-router-dom";


const Product = ({ product }) => {
 
  return (
    <Link to={`/detail/${product.id}`}>
    <div className=" border-3 overflow-hidden cursor-pointer rounded-md px-4 py-2 flex flex-col items-center w-45">
      
      <div className=" w-40 h-50 bg-amber-200 p-2 rounded-md flex items-center justify-center" >
        <LazyLoadImage
          src={product.image}
          alt={product.title}
         width={100}
        />
      </div>
      <p className=" truncate w-[100%]">{product.title}</p>
      <p>GHC {product.price}</p>
     
    
    </div>
      </Link>
  );
};

export default Product;
