import { useEffect, useState } from "react";

function useCurrencyInfo(currency){
    const [data, setData] = useState({}) //empty object pass kr dete hai taki error na aaye // empty object so that the UI 
    // does not break
    useEffect(()=>{
        async function getData(){
           try {
             const res = await fetch(`https://open.er-api.com/v6/latest/${currency}`) 
            const getJsonData = await res.json()
            // ab iss data to regular variable me hold nahi kr skte kyuki usse UI update nahi hogi to useState 
            // hook use krna padega
            setData(getJsonData.rates)
             console.log(data);
           } catch (error) {
            console.log("Error in fetching data from API", error)
           }
        }
        getData()
    },[currency])// i want ki jab bhi ye hook load hoga tab mai ye api ko call krvau to mai useEffect use krunga
   
    return data;
}

export default useCurrencyInfo;
