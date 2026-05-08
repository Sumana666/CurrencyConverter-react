function ExchangeResult({amount, from, convertedAmount, to}){
    return(
        <div className="msg">
            {amount} {from} = {convertedAmount} {to}
        </div>
    );
}
export default ExchangeResult;