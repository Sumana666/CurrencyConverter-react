import { useState, useMemo } from 'react'
import CurrencyDropdown from "./components/CurrencyDropdown";
import ExchangeResult from "./components/ExchangeResult";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import { countryList } from "./data/countryList";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const rates = useCurrencyInfo(from);

  const convertedAmount = useMemo(() =>{
    if (!rates[to]) return 0;
    return (amount * rates[to]).toFixed(2);
  }, [amount, rates, to]);

  const swapCurrency = () =>{
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="container">

      <h2>Currency Converter</h2>

      <div className="amount-container">
        <p>Enter Amount</p>

        <input type="number" value={amount}
        onChange={(e)=> setAmount(Number(e.target.value))}/>
      </div>

      <div className="dropdown">

        <CurrencyDropdown
         label="From"
          currency={from}
          setCurrency={setFrom}
          countryList={countryList}
        />

          <button className="swap-icon" onClick={swapCurrency}>
           ⇄
          </button>

        <CurrencyDropdown
        label="To"
          currency={to}
          setCurrency={setTo}
          countryList={countryList}
        />

      </div>

      <ExchangeResult
        amount={amount}
        from={from}
        convertedAmount={convertedAmount}
        to={to}
      />
    </div>
  )
}

export default App
