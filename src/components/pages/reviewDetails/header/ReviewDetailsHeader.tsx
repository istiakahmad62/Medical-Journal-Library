import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PATHS } from "../../../../constants/path";
import { Button } from "../../../ui/button";

export const ReviewDetailsHeader = () => {
  const navigate = useNavigate();

  const backToHome = () => {
    navigate(PATHS.HOME);
  };

  return (
    <>
      <Button
        className="flex items-center gap-1 md:gap-2 cursor-pointer"
        variant="ghost"
        onClick={backToHome}
      >
        <ArrowLeft className="w-3.5 h-3.5 md:w-4.5 md:h-4.5" />{" "}
        <span className="text-[#414141] text-xs md:text-base">
          Back to Results
        </span>
      </Button>
    </>
  );
};
