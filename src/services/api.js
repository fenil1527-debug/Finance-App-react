import axios from "axios";

const BASE_URL = "https://api.exchangerate-api.com/v4/latest/INR";

export const getRates = async () => {
  try {
    const res = await axios.get(BASE_URL);
    return res.data.rates;
  } catch {
    return null;
  }
};