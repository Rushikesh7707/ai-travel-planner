
"use client";

import { useState } from "react";

const exchangeRates: Record<string, number> = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0095,
  AED: 0.044,
  JPY: 1.8,
};

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("1000");
  const [fromCurrency, setFromCurrency] = useState("INR");
  const [toCurrency, setToCurrency] = useState("USD");

  const numericAmount = Number(amount);

  const convertedAmount =
    Number.isFinite(numericAmount) && numericAmount >= 0
      ? (numericAmount / exchangeRates[fromCurrency]) *
        exchangeRates[toCurrency]
      : 0;

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        💱 Currency Converter
      </h2>

      <p className="text-gray-500 mb-5">
        Convert money between different currencies.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Enter Amount
          </label>

          <input
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter amount"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            From Currency
          </label>

          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3"
          >
            {Object.keys(exchangeRates).map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            To Currency
          </label>

          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3"
          >
            {Object.keys(exchangeRates).map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={swapCurrencies}
        className="mt-4 bg-blue-50 text-blue-700 px-5 py-2 rounded-lg font-semibold hover:bg-blue-100 transition"
      >
        ⇅ Swap Currencies
      </button>

      <div className="mt-6 bg-blue-100 border border-blue-300 rounded-xl p-5">
        <p className="text-sm text-gray-600 mb-2">
          Converted Amount
        </p>

        <h3 className="text-3xl font-bold text-blue-700">
          {convertedAmount.toLocaleString("en-IN", {
            maximumFractionDigits: 2,
          })}{" "}
          {toCurrency}
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          {amount || "0"} {fromCurrency} ={" "}
          {convertedAmount.toFixed(2)} {toCurrency}
        </p>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        Note: These are sample exchange rates for demonstration.
        Live exchange rates will be connected later.
      </p>
    </div>
  );
}
