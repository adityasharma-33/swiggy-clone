import { useState, useEffect } from "react";
import { useParams } from "react-router"
import Searchbar from "./Searchbar";
import Shimmer2 from "./shimmer2";



export default function SearchFood(){
    
    const {id} = useParams();
    
    const [food,setFood] = useState("")
    const [RestData, setRestData] = useState([]);

    useEffect(()=>{
        
            async function fetchData() {
               
               const proxyServer = "https://cors-anywhere.herokuapp.com/"
               const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
               const response = await fetch(proxyServer+swiggyAPI);
               const data = await response.json();
               const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
               const filterData = tempData.filter((items)=> 'title' in items?.card?.card)
               setRestData(filterData);
            }


           
            fetchData();`1`
        },[])
        
        if(RestData.length == 0){
           return(
            <>
            <div className="w-[80%] mx-auto mt-20">
            <input className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"  placeholder="Search here" onChange={(e)=>setFood(e.target.value)}></input>
        </div>
        <Shimmer2></Shimmer2>
            </>
           )
           

        
        }
         

    return(
        <>
        <div className="w-[80%] mx-auto mt-20">
            <input className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"  placeholder="Search here" onChange={(e)=>setFood(e.target.value)}></input>
        </div>
        
        <div className="w-[80%] mx-auto mt-10">
          {
            RestData
            .filter(item => item?.card?.card?.itemCards) // Only those that have itemCards
            .flatMap(item => item.card.card.itemCards) // Flatten itemCards
            .filter(item => item.card.info.name.toLowerCase().includes(food.toLowerCase())) // Filter by name
            .map((item) => ( 
                <Searchbar key={item.card.info.id} Data={item.card.info} />
            ))
          }
            

        </div>
        </>
    )
}