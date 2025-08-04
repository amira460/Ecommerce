
import  { useState, useEffect } from "react";
import { FaArrowUp } from 'react-icons/fa';
function ScrollBtn() {
     const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!showButton) return null;
  return (
   <button 
      onClick={scrollToTop} 
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        padding: "10px ",
        fontSize: "16px",
        cursor: "pointer",
        zIndex: 1000,
        color: 'burlywood',
        height:'40px',
        width:'40px',
        borderRadius:'50%',
        display:'flex',
        alignItems:'center',
        justifyContent:'center'
      }}
    >
     <FaArrowUp/>
    </button>
  )
}

export default ScrollBtn