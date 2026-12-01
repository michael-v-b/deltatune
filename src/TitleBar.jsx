import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router";
const TitleBar = ({ onPhone }) => {
  const navigate = useNavigate();
  return (
    <>
      <div className="title-bar">
        <div />
        <div className="title">Deltatune</div>
        <div className="title-option-container">
          <Link to="/daily" className="title-option">
            Daily
          </Link>
          <div className="title-option-seperator">|</div>
          <Link
            to="/endless"
            whileHover={{ color: "yellow" }}
            className="title-option"
          >
            Endless
          </Link>
          <div className="title-option-seperator">|</div>
          <Link
            to="/librarby"
            whileHover={{ color: "yellow" }}
            className="title-option"
          >
            Motif Librarby
          </Link>
          <div className="title-option-seperator">|</div>
          <Link
            to="/thanks"
            whileHover={{ color: "yellow" }}
            className="title-option"
          >
            Thanks
          </Link>
        </div>
      </div>
    </>
  );
};
export default TitleBar;
