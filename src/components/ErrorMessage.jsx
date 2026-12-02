import { IoMdAlert } from "react-icons/io";
import "./ErrorMessage.css";

export default function ErrorMessage() {
  return (
    <div className="error-box">
      <IoMdAlert className="error-icon" />
      <div>
        <h2>City not found</h2>
        <p>Check the spelling and try again.</p>
      </div>
    </div>
  );
}
