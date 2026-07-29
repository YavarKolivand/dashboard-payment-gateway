import { useState } from "react";
import CreditCard from "./CreditCard";
import banks from "../data/banks";

function ViewPayment() {
  const [cardNumber, setCardNumber] = useState("");
  const [cvv2, setCvv2] = useState("");
  const [expireMounth, setExpireMounth] = useState("");
  const [expireYear, setExpireYear] = useState("");
  const [bankName, setbankName] = useState("");

  const handleName = (cardNum) => {
    const targetNum = cardNum.slice(0, 6);
    const result = banks[targetNum];
    setbankName(result);
  };

  return (
    <>
      <div
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-[#f8f8f8] relative overflow-hidden"
      >
        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
            linear-gradient(#dcdcdc 1px, transparent 1px),
            linear-gradient(90deg, #dcdcdc 1px, transparent 1px)
          `,
            backgroundSize: "70px 70px",
          }}
        />

        {/* Blue Glow */}
        <div className="absolute w-100 h-150 rounded-full bg-sky-200/40 blur-3xl" />

        {/* Main Card */}
        <div className="relative z-10 w-full max-w-117 max-h-175 bg-white rounded-3xl border border-gray-300 shadow-xl p-6">
          {/* Credit Card */}
          <CreditCard
            prop={{ cardNumber, cvv2, expireMounth, expireYear, bankName }}
          />

          {/* Card Number */}
          <div className="mb-4">
            <label className="block text-right font-medium mb-1">
              شماره کارت:
            </label>

            <input
              value={cardNumber}
              onChange={(e) => {
                setCardNumber(e.target.value);
                handleName(e.target.value);
              }}
              type="text"
              placeholder="****"
              className="w-full h-10 rounded-xl border border-gray-300 px-4 text-center outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-rose-400 text-xs mt-1 font-semibold">
              {cardNumber.length > 16
                ? "شماره کارت نمیتواند بیشتر از 16 رقم باشد."
                : ""}
            </p>
          </div>

          {/* CVV2 */}
          <div className="mb-4">
            <label className="block text-right font-medium mb-1">CVV2:</label>

            <input
              value={cvv2}
              onChange={(e) => setCvv2(e.target.value)}
              type="text"
              placeholder="***"
              className="w-full h-10 rounded-xl border border-gray-300 px-4 text-center outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Expire Date */}
          <div className="grid grid-cols-2 gap-5 mb-4">
            <div>
              <label className="block text-right font-medium mb-1">
                ماه انقضا:
              </label>

              <input
                value={expireMounth}
                onChange={(e) => setExpireMounth(e.target.value)}
                type="text"
                placeholder="**"
                className="w-full h-10 rounded-xl border border-gray-300 text-center outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-right font-medium mb-1">
                سال انقضا:
              </label>

              <input
                value={expireYear}
                onChange={(e) => setExpireYear(e.target.value)}
                type="text"
                placeholder="**"
                className="w-full h-10 rounded-xl border border-gray-300 text-center outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mb-4">
            <button className="flex-1 h-10 rounded-xl cursor-pointer bg-blue-600 text-white font-bold hover:bg-blue-700 transition">
              تایید و پرداخت
            </button>

            <button className="w-32 h-10 cursor-pointer rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition">
              انصراف
            </button>
          </div>

          {/* Alert Box */}
          <div className="bg-amber-50 border border-amber-300 rounded-2xl p-2 text-amber-700 text-sm leading-5">
            <p>• تمامی فیلد ها اجباری هستند.</p>
            <p>
              • جهت جلوگیری از باطل شدن کارت، اطلاعات خود را با دقت وارد نمایید.
            </p>
            <p>• تمامی اطلاعات برای سامانه کی دی پی محفوظ می‌باشد.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ViewPayment;
