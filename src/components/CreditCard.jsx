function CreditCard({prop}) {
  return (
    <>
      <div className="bg-linear-to-b from-blue-600 to-blue-700 rounded-xl p-6 shadow-lg mb-4 text-white">
        <div className="text-right mb-5">
          <span className="font-bold text-xl mr-2">{prop.bankName ? prop.bankName : "------"}</span>
        </div>

        <div className="mb-3">
          <label className="block text-sm mb-2">شماره کارت:</label>

          <div className="h-10 rounded-xl border border-white/20 bg-white/5 flex items-center justify-center text-xl tracking-widest text-gray-300">
            {prop.cardNumber ? prop.cardNumber :" XXXX XXXX XXXX XXXX"}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm mb-2">cvv2 : </label>

            <div className="h-7 rounded-xl border border-white/20 bg-white/5 flex items-center justify-center text-gray-300">
              {prop.cvv2 ? prop.cvv2 :"***"}
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">ماه انقضا:</label>

            <div className="h-7 rounded-xl border border-white/20 bg-white/5 flex items-center justify-center text-gray-300">
              {prop.expireMounth ? prop.expireMounth :"**"}
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">سال انقضا:</label>

            <div className="h-7 rounded-xl border border-white/20 bg-white/5 flex items-center justify-center text-gray-300">
              {prop.expireYear ? prop.expireYear :"**"}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CreditCard;
