import { useState, useEffect } from "react";

function useCurrencyInfo(currency){

    const [rates, setRates] = useState({});

    useEffect(()=>{
        const fetchCurrency = async () => {
            try{
                const response = await fetch(
          `https://open.er-api.com/v6/latest/${currency}`
        );

        const data = await response.json();

        setRates(data.rates);
            } 
            catch(error){
                console.log("Error fetching currency data", error)
            }
        };
        fetchCurrency();
    }, [currency]);

    return rates;
}

export default useCurrencyInfo;