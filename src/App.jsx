import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [rates, setRates] = useState({});
  const [baseCurrency, setBaseCurrency] = useState("USD");
  const [quoteCurrency, setQuoteCurrency] = useState("EUR");
  const [amount, setAmount] = useState(1);
  const [converted, setConverted] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [language, setLanguage] = useState("en");

  // 🌍 Translations
  const t = {
    en: {
      title: "Currency Converter",
      amount: "Amount:",
      from: "From currency:",
      to: "To currency:",
      refresh: "Refresh rates",
      loading: "Loading exchange rates...",
      error: "Error:",
      enter: "Enter values to see the result.",
      dataSource: "Data source: open.er-api.com | Updated in real time",
      back: "← Back Home",
    },
    pl: {
      title: "Przelicznik walut",
      amount: "Kwota:",
      from: "Z waluty:",
      to: "Na walutę:",
      refresh: "Odśwież kursy",
      loading: "Ładowanie kursów walut...",
      error: "Błąd:",
      enter: "Wpisz wartości, aby zobaczyć wynik.",
      dataSource: "Źródło danych: open.er-api.com | Aktualizowane w czasie rzeczywistym",
      back: "← Powrót",
    },
  };

  // 💵 Currency symbols
  const currencies = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    PLN: "zł",
    CHF: "Fr",
    CZK: "Kč",
    NOK: "kr",
    SEK: "kr",
    DKK: "kr",
    HUF: "Ft",
    RON: "lei",
    HRK: "€",
    BGN: "лв",
    TRY: "₺",
    UAH: "₴",
  };
  const currencyList = Object.keys(currencies);

  // 🔄 Fetch exchange rates
  async function fetchRates(base = baseCurrency) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://open.er-api.com/v6/latest/${base}`);
      if (!res.ok) throw new Error(`Network error: ${res.status}`);
      const data = await res.json();
      if (!data || !data.rates) throw new Error("Invalid API response");
      setRates(data.rates);
    } catch (e) {
      console.error("Error fetching rates:", e);
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRates(baseCurrency);
  }, [baseCurrency]);

  useEffect(() => {
    if (rates && rates[quoteCurrency]) {
      const val = amount * rates[quoteCurrency];
      setConverted(val);
    } else {
      setConverted(null);
    }
  }, [amount, rates, quoteCurrency]);

  const handleSwap = () => {
    const prevBase = baseCurrency;
    setBaseCurrency(quoteCurrency);
    setQuoteCurrency(prevBase);
  };

  const formatNumber = (num) => {
    if (num === null || num === undefined || isNaN(num)) return "";
    return Number(num).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="app-container">
      {/* 🌍 Language selector + back button */}
      <div className="top-bar">
        <a href="https://3ryk-prog.github.io/3ryk-ProgP" className="back-btn">
          {t[language].back}
        </a>
        <select
          className="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en">🇬🇧 English</option>
          <option value="pl">🇵🇱 Polski</option>
        </select>
      </div>

      <h1>{t[language].title}</h1>

      <div className="converter-box">
        <div className="input-group">
          <label>{t[language].amount}</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
          />
        </div>

        <div className="currency-selectors">
          <div>
            <label>{t[language].from}</label>
            <select
              value={baseCurrency}
              onChange={(e) => setBaseCurrency(e.target.value)}
            >
              {currencyList.map((c) => (
                <option key={c} value={c}>
                  {c} ({currencies[c]})
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleSwap} className="swap-btn">
            ↔
          </button>

          <div>
            <label>{t[language].to}</label>
            <select
              value={quoteCurrency}
              onChange={(e) => setQuoteCurrency(e.target.value)}
            >
              {currencyList.map((c) => (
                <option key={c} value={c}>
                  {c} ({currencies[c]})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="result-box">
          {loading ? (
            <p>{t[language].loading}</p>
          ) : error ? (
            <p className="error">
              {t[language].error} {error}
            </p>
          ) : converted ? (
            <p>
              {formatNumber(amount)} {baseCurrency} ({currencies[baseCurrency]}) ={" "}
              <strong className="result-value">
                {formatNumber(converted)} {quoteCurrency} ({currencies[quoteCurrency]})
              </strong>
            </p>
          ) : (
            <p>{t[language].enter}</p>
          )}
        </div>

        <button className="refresh-btn" onClick={() => fetchRates(baseCurrency)}>
          {t[language].refresh}
        </button>
      </div>

      <footer>
        <small>{t[language].dataSource}</small>
      </footer>
    </div>
  );
}
