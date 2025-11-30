import { useSelector } from "react-redux";

function RestHeader(){
    const count = useSelector(state=> state.slice1.count)
    return(
        <>
        <div className="container w-[80%] mx-auto px-4 py-8 bg-gray-200 text-5xl flex justify-between items-center  ">
            <div>
                <p className="text-orange-600 font-bold">swiggy</p>
            </div>

            <div>
                <p>cart:{count}</p>
                
            </div>
        </div>
        </>
    )
}
export default RestHeader;