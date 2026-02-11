import {useEffect, useState} from "react"

function useCurrencyInfo(from){
    const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`)
        .then((res) => res.json())
        .then((res) => setData(res[from]))
        console.log(data);
    }, [from])
    console.log(data);
    return data
}
export default useCurrencyInfo;

