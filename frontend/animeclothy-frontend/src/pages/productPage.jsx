import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Star, Heart, ArrowRight, ShieldCheck, Truck, RefreshCw, ChevronDown, Plus, Minus } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import {ProductData} from '../data/productData.'
import { useCart } from '../context/cartContext';

export default function productPage() {


  const { addToCart, removeFromCart, updateQuantity } = useCart();
  
  const { id } = useParams();
  const product = ProductData.find((item) => item.id === Number(id));
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [addedAlert, setAddedAlert] = useState(false);

  const handleAddToCart = () => {
    // Add specific selection to cart context
    addToCart(product, selectedSize, selectedColor, 1);
    
    // Feedback state
    setAddedAlert(true);
    setTimeout(() => setAddedAlert(false), 2000);
  };



  if (!product) return <h2>Product Not Found</h2>;
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <div className="w-[80vw] flex justify-between m-auto my-3 max-[800px]:w-[90vw] max-[800px]:flex-col max-[800px]:items-center ">
            <div className=" w-[50vw]">
                <img src={product.image} alt="" className=' max-[800px]:w-[90%]' />
            </div>
            <div className="w-[50vw] px-2 max-[800px]:w-[90vw]">
              <h1 className=' text-4xl font-bold max-[800px]:text-2xl'>{product.name}</h1>
                <p>{product.description}</p>
                <div className=" size py-5 flex gap-1">
                   {product.sizes.map((size)=> (
                    <p key={size}  onClick={(e)=>setSelectedSize(e.currentTarget.id)} id={size} className={selectedSize==size?`px-4 py-2 cursor-pointer bg-black text-white border` : `px-4 py-2 cursor-pointer border`}>{size}</p>
                  ))}
                </div> 
                
                 <div className=" flex flex-col gap-3.5  ">
                  <p>Available Colors -</p>
                   {product.color.map((color)=> (
                  <p key={color} onClick={(e)=>setSelectedColor(e.currentTarget.id)} id={color} className={selectedColor==color?`w-fit border px-4 py-1 rounded-full bg-black text-white` : `w-fit border px-4 py-1 rounded-full`}>  {color} </p>
                 ))}
                 </div>
                
                 
                 <div className=" mt-10">
            <button onClick={handleAddToCart} className=' bg-black text-amber-50 px-8 py-4 rounded-full'>Add to Cart</button>
          </div>  

          {addedAlert && (
          <p className="mt-3 text-sm text-emerald-600 font-medium">
            ✓ Added {product.name} ({selectedColor}, {selectedSize}) to cart!
          </p>
        )}

            </div>
        </div>
        <div className="recommended w-[80vw] m-auto py-4 gap-3">
          <h2 className=' py-2.5 font-bold font-black'>Recommended collection</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ProductData.map((product) => (
            <Link
            key={product.id}
            to={`/product/${product.id}`}
            >
            <div
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-md">
                  {product.tag}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-slate-900 text-sm line-clamp-1">{product.name}</h3>
                <p className="text-slate-500 text-sm mt-1">{product.price}</p>
                
              </div>
            </div>
            </Link>
          ))}
        </div>
        </div>
    </div>
  );
}