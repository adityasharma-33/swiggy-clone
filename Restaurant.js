import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";

export default function Restaurant(){
   
    const [RestData, setRestData] = useState([]);
    const [sort,setSort] = useState([]);



    useEffect(()=>{
    
     async function fetchData() {
        
        const proxyServer = "https://cors-anywhere.herokuapp.com/"
        const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
        const response = await fetch(proxyServer+swiggyAPI);
        const data = await response.json();
        setRestData(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
     }

     fetchData();
    },[])

    console.log(RestData);
   
    // Shimmer Effect 
    if(RestData.length == 0){
        return <Shimmer></Shimmer>
    }
    function extractCost(text) {
      return parseInt(text?.match(/\d+/)?.[0]) || 0;
    }
    function lowtoheigh(){
    const array = [...RestData];
    array.sort((a,b)=>extractCost(a?.info?.costForTwo) - extractCost(b?.info?.costForTwo))
    console.log(array);
    setSort(array);

  
    }
    function heightolow(){
      const array = [...RestData];
      array.sort((a,b)=>extractCost(b.costForTwo) - extractCost(a.costForTwo))
      setSort(array);
        }

    return (

        <>

        <div className="w-[80%] mx-auto mt-10 flex gap-10">
            <button className="text-xl py-2 px-4 border rounded-2xl" onClick={()=> lowtoheigh()}>Cost: low to heigh</button>
            <button className="text-xl py-2 px-4 border rounded-2xl" onClick={()=> heightolow()}>Cost: heigh to low</button>
        </div>
        
        
        
       
        <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
            
            { 
            sort.length != 0 ? sort.map((data)=> <RestCard key={data?.info?.id} restInfo={data}></RestCard>):
                RestData.map((restInfo)=><RestCard key={restInfo?.info?.id} restInfo={restInfo}></RestCard>)
            }

        </div>
                
        </>
    )

}

// import { useEffect, useState } from "react";
// import RestCard from "./RestCard";
// import Shimmer from "./Shimmer";

// export default function Restaurant() {
//   const [RestData, setRestData] = useState([]);
//   const [sort, setSort] = useState([]);

//   useEffect(() => {
//     async function fetchData() {
//       const proxyServer = "https://cors-anywhere.herokuapp.com/";
//       const swiggyAPI =
//         "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
//       const response = await fetch(proxyServer + swiggyAPI);
//       const data = await response.json();
//       setRestData(
//         data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || []
//       );
//     }

//     fetchData();
//   }, []);

//   // Shimmer Effect
//   if (RestData.length === 0) {
//     return <Shimmer />;
//   }

//   // Helper to extract numeric cost from "₹300 for two"
//   function extractCost(text) {
//     return parseInt(text?.match(/\d+/)?.[0]) || 0;
//   }

//   // Generalized sort function
//   function sortByCost(order = "asc") {
//     const array = [...RestData];
//     array.sort((a, b) => {
//       const costA = extractCost(a.info.costForTwo);
//       const costB = extractCost(b.info.costForTwo);
//       return order === "asc" ? costA - costB : costB - costA;
//     });
//     setSort(array);
//   }

//   return (
//     <>
//       <div className="w-[80%] mx-auto mt-10 flex gap-10">
//         <button
//           className="text-xl py-2 px-4 border rounded-2xl"
//           onClick={() => sortByCost("asc")}
//         >
//           Cost: low to high
//         </button>
//         <button
//           className="text-xl py-2 px-4 border rounded-2xl"
//           onClick={() => sortByCost("desc")}
//         >
//           Cost: high to low
//         </button>
//       </div>

//       <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
//         {(sort.length !== 0 ? sort : RestData).map((restInfo) => (
//           <RestCard key={restInfo?.info?.id} restInfo={restInfo} />
//         ))}
//       </div>
//     </>
//   );
// }
