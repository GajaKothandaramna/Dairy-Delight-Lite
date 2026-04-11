
import { useEffect,  useState } from "react"
//import axios from "axios";

import { SearchDairy } from "./SearchDiary";
import { DairyCard } from "./DairyCard";
import { ErrorMessage } from "./ErrorMessage";
import type { Dairy } from "../types/Dairy";

export function DairyList()
{
    const[sortby, setsortby]=useState("")
    const[searchText, setsearchText]=useState("")
    const[Dairys,setDairys]=useState<Dairy[]>([]);
    const [loadingMessage,setloadingMessage]=useState(true)
    const[errMessage, seterrMessage]=useState("")
    const [type, setType] = useState("all");

    useEffect(()=>
    {
        async function getData()
        {
            try{
                // const res=await axios.get("http://localhost:3000/dairy")
                // console.log(res.data)
                // setDairys(res.data)
                const res = await fetch(`${import.meta.env.BASE_URL}dairy.json`);
                const data = await res.json();
                console.log(data);
                //setDairys(data.dairy);
                setDairys(Array.isArray(data) ? data : data.dairy);
            }
            catch(err)
            {
                seterrMessage("Error has occured")
            }
            finally{setloadingMessage(false)}
        }
        getData();
    },[])
    
    
    const filteredArray = Dairys.filter((dairy: Dairy) => {
    const matchesSearch =
      dairy.name.toLowerCase().includes(searchText.toLowerCase()) ||
      dairy.price.toString().includes(searchText);
      

    const matchesType =
      type === "all" ||  dairy.type.toLowerCase() === type.toLowerCase();

    return matchesSearch && matchesType;
  });
  
    const sortedDairys=[...filteredArray].sort((a:Dairy,b:Dairy)=>
    {
        if(sortby==="name")
             return String(a.name).localeCompare(String(b.name))
        if(sortby==="price")
           return a.price-b.price
        return 0;
    })
  
    return(
        <div >
            <div className="select_align">
                <SearchDairy onChange1={setsearchText} type={type}
                                    setType={setType} ></SearchDairy>
                
                <select onChange={(event) => setsortby(event.currentTarget.value)} >
                    <option>Select</option>
                    <option value="name">Dairy Name</option>
                    <option value="price">Dairy Price</option>
                </select>
            </div>
             { loadingMessage && <p> loading....</p>}
                {(errMessage)? <ErrorMessage msg={errMessage}></ErrorMessage>:<p> </p>
             }

             {!loadingMessage && Dairys.length === 0 && (
                    <p>No dairy products available right now.</p>
                )}
           
             {sortedDairys.length === 0 ? (
                        <p>No products match your search or filter.</p>) : (

            <ul className="dairylist">
            {
                sortedDairys.map((dairy:Dairy)=>
                <DairyCard key={dairy.id} dairy1={dairy}/>)

            }
            </ul> 
            )}
        </div>
    )
}
