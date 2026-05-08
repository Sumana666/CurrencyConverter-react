import React from "react";
import { memo } from "react";
import { countryList } from "../data/countryList";

function CurrencyDropdown({label, currency, setCurrency, countryList}){
    return(
        <div>

            <p>{label}</p>

            <div className="select-container">

                <img src={`https://flagsapi.com/${countryList[currency]}/flat/64.png`}
                alt="flag"
                />

                <select value={currency} 
                onChange={(e)=>setCurrency(e.target.value)}
                >
                    {Object.keys(countryList).map((curr) => (
            <option key={curr} value={curr}>
              {curr}
            </option> //dynamically create all currency options inside the <select> dropdown
          ))}
                </select>
            </div>
        </div>
    );
}
export default memo(CurrencyDropdown);