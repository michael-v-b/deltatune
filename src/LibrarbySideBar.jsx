import { motion } from "framer-motion";
import { useEffect, useState } from "react";
const LibrarbySideBar = ({ profileRefs, motifEntries }) => {
  const [onPhone, setPhone] = useState(window.innerWidth <= 480);
  const [isOpen, setOpen] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      console.log("screen width: " + screen.width);
      if (screen.width <= 480) {
        setPhone(true);
      } else {
        setPhone(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.addEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="librarby-side-bar">
        <motion.div
          className="librarby-side-content-container"
          style={
            onPhone && { width: isOpen ? "90vw" : "0vw", transition: "0.5s" }
          }
        >
          <div className="side-bar-top">Motif List</div>
          {motifEntries.map((value, index) => {
            return (
              <motion.div
                className="motif-sidebar-entry"
                whileHover={{ scale: 1.1, color: "yellow" }}
                whileTap={{ scale: 0.9 }}
                onMouseUp={() => {
                  setOpen(false);
                  profileRefs.current[index].scrollIntoView({
                    block: onPhone ? "end" : "center",
                    behavior: "smooth",
                  });
                }}
              >
                {value[0]}
              </motion.div>
            );
          })}
        </motion.div>
        {onPhone && (
          <motion.div
            className="librarby-open-button"
            onMouseUp={() => {
              setOpen(!isOpen);
            }}
          >
            {isOpen ? "<" : ">"}
          </motion.div>
        )}
      </div>
    </>
  );
};

export default LibrarbySideBar;
