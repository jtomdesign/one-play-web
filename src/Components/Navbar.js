import { useState } from "react";
import { IoSearch, IoMenu, IoClose } from "react-icons/io5";
import { IoHeartOutline } from "react-icons/io5";
const Navbar = ({
  setShowSearch,
  classname = "",
  setShowMyList,
  user,
  handleLogout,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className={`navbar ${classname}`}>
      <div className="logo">
        <img src="/oneplay-logo-white.png" alt="" className="logo-white" />
      </div>
      
      <div className={`links ${showMenu ? "active" : ""}`}>
        <IoClose className="close-menu" onClick={() => setShowMenu(false)} />
        <a href="#" onClick={() => setShowMenu(false)}>Home</a>
        <a href="#" onClick={() => setShowMenu(false)}>Movies</a>
        <a href="#" onClick={() => setShowMenu(false)}>TV Shows</a>
        <a href="#" onClick={() => setShowMenu(false)}>New</a>
      </div>

      <div className="actions">
        <IoSearch className="icon" onClick={() => setShowSearch(true)} />
        <IoHeartOutline
          className="icon"
          onClick={() => setShowMyList(m => (m ? false : true))}
        />
        {user ? (
          <div className="user-profile">
            <img src={user.avatar} alt="User Avatar" />
            <span>{user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div className="user-profile">
            <span>Guest</span>
          </div>
        )}
        <IoMenu className="menu-btn" onClick={() => setShowMenu(true)} />
      </div>
    </div>
  );
};

export default Navbar;
