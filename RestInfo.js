import { useState } from "react"
import { Additem,IncrementItem,DecrementItem } from "./Slice";
import { useDispatch } from "react-redux";
export default function RestInfo({restData}){

  const [count,setCount] = useState(0);
  const dispatch = useDispatch();

  function handleAdditem(){
    setCount(1);
    dispatch(Additem(restData));

  }

  function handleIncrement(){
  setCount(count+1);
  dispatch(IncrementItem(restData))
    
  }

  function handleDecrement(){
 setCount(count-1);
 dispatch(DecrementItem(restData))
  }


    return (
         <>
        <div className="flex w-full justify-between mb-2 pb-2">
          <div className="w-[70%]">
            <p className="text-2xl text-gray-700 font-semibold mb-1">{restData?.name}</p>
            <p className="text-xl">{"₹"+ ("defaultPrice" in restData ? restData?.defaultPrice/100:restData?.price/100)}</p>
            <span className="text-green-700">{restData?.ratings?.aggregatedRating?.rating}</span>
            <span>{"("+restData?.ratings?.aggregatedRating?.ratingCountV2+")"}</span>
            <p>
                {restData?.description}
            </p>    
          </div>
          <div className="w-[20%] relative">
            <img className="w-full h-36 object-cover rounded-3xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restData.imageId}></img>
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
        <hr className="mb-6 mt-2"></hr>
        </>

    )
}