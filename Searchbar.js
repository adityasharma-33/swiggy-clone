import { useState } from "react";
import { Additem,IncrementItem,DecrementItem } from "./Slice";
import { useDispatch } from "react-redux";
function Searchbar({Data}){
    const [count,setCount] = useState(0);
    const dispatch = useDispatch();
    function handleAdditem(){
        setCount(count+1)
        dispatch(Additem(Data));
    
      }
    
      function handleIncrement(){
      setCount(count+1);
      dispatch(IncrementItem(Data))
        
      }
    
      function handleDecrement(){
     setCount(count-1);
     dispatch(DecrementItem(Data))
      }
    
    return(
        <>
        <div className="w-full mt-10 flex justify-between px-4 py-6 bg-amber-300 rounded-2xl">
            <div className="w-[70%]">
                <p className="text-2xl text-gray-700 font-semibold mb-1">{Data.name}</p>
                <p className="text-xl">{"₹"+("defaultPrice" in Data ? Data?.defaultPrice/100:Data?.price/100)}</p>
                <p className="text-green-700 text-xl">{Data?.ratings?.aggregatedRating?.rating}</p>
                <p>{Data?.description}</p>
            </div>
            <div className="w-[20%] relative">
            <img className="w-full h-36 object-cover rounded-3xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+Data.imageId}></img>
            {
              count === 0?(<button className="absolute bottom-1 left-20 rounded-xl text-2xl text-green-600 px-6 py-2 shadow-md border border-white bg-white" onClick={()=>handleAdditem()}>ADD</button>):(
                <div className="absolute bottom-1 left-20 rounded-xl text-xl px-6 py-2 shadow-md border border-white bg-white flex gap-4">
                  <button onClick={()=> handleDecrement()}>-</button>
                  <span className="text-green-600">{count}</span>
                  <button onClick={()=>  handleIncrement() }>+</button>
                </div>
              )
            }
            
            </div>
        </div>
        </>
    )
}
export default Searchbar