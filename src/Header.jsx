import logo from "./assets/logo.png";
import "./src.css";
import hamburger from "./assets/bars.png";

const Header = () => {
  function handleNavClick() {
    document.getElementById("navbar").classList.toggle("hidden");
  }
  return (
    <nav className="relative flex items-center justify-between p-8 z-100">
      <div className=" ">
        <img src={logo} className="w-48" alt="" />
      </div>

      <div>
        <img
          className="md:hidden block w-10 -mt-2 cursor-pointer"
          src={hamburger}
          onClick={handleNavClick}
          alt=""
          id="harmburger"
        />
      </div>

      <div
        className="md:block hidden absolute md:top-0 md:right-0 top-20 right-14 md:relative z-10 md:p-0 p-3 md:bg-transparent bg-appColor"
        id="navbar"
      >
        <ul className="flex md:flex-row flex-col items-center text-white  text-xl gap-5">
          <li
            onClick={() =>
              document.getElementById("navbar").classList.add("hidden")
            }
            className="mx-2 cursor-pointer hover:text-orange"
          >
            Home
          </li>
          <li className="mx-2 cursor-pointer hover:text-orange">Programs</li>
          <li className="mx-2 cursor-pointer hover:text-orange">Why us</li>
          <li className="mx-2 cursor-pointer hover:text-orange">Plans</li>
          <li className="mx-2 cursor-pointer hover:text-orange">
            Testimonials
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;
