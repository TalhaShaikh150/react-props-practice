import { FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
const Social = () => {
  return (
    <div className="flex items-center justify-center text-4xl gap-10">
      <FaFacebookF />
      <BsTwitterX />
      <FaInstagram />
      <FaGithub />
    </div>
  );
};

export default Social;
