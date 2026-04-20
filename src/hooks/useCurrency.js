import { useEffect, useState } from "react";
import { getRates } from "../services/api";

export const useCurrency = () => {
  const [rates, setRates] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState("INR");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getRates()
      .then(setRates)
      .finally(() => setLoading(false));
  }, []);

  const convert = (amountInINR) => {
    if (!rates || selectedCurrency === "INR") return amountInINR;
    return (amountInINR * (rates[selectedCurrency] || 1));
  };

  const format = (amountInINR) => {
    const converted = convert(amountInINR);
    const symbols = { INR: "₹", USD: "$", EUR: "€", GBP: "£", JPY: "¥", AED: "د.إ" };
    const sym = symbols[selectedCurrency] || selectedCurrency;
    return `${sym}${converted.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
  };

  const symbol =
    { INR: "₹", USD: "$", EUR: "€", GBP: "£", JPY: "¥", AED: "د.إ" }[selectedCurrency] || selectedCurrency;

  return { rates, selectedCurrency, setSelectedCurrency, convert, format, symbol, loading };
};
