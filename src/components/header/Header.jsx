import { Link } from "react-router";

function Header() {
  return (
    <>
    <div className="container mx-auto max-w-screen bg-sky-200/75 py-3 px-4">
        <Link to="/chart" className=" bg-sky-500 py-2 px-4 rounded-sm
         text-white font-semibold cursor-pointer hover:bg-sky-600">پرداخت های من</Link>
    </div>
    </>
  )
}

export default Header;