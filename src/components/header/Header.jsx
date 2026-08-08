import { Link } from "react-router";

function Header() {
  return (
    <header className="bg-white border-b border-gray-100 shadow-sm">
      <div className="container mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">

        <Link 
          to="/" 
          className="text-xl font-bold text-slate-800 flex items-center gap-2"
        >
          <span className="w-9 h-9 flex items-center justify-center rounded-xl bg-sky-500 text-white">
            Y
          </span>
          Pay
        </Link>

        <Link
          to="/chart"
          className="
            bg-sky-500 
            hover:bg-sky-600 
            transition-all duration-300
            text-white 
            font-medium
            px-5 py-2.5
            rounded-xl
            shadow-sm
            hover:shadow-md
          "
        >
          پرداخت‌های من
        </Link>

      </div>
    </header>
  );
}

export default Header;