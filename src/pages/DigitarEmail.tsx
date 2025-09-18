import { useState } from "react";
import Template from "../components/Template";
import { useNavigate } from "react-router-dom";

const row1 = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const row2 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const row3 = ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ç"];
const row4 = ["Z", "X", "C", "V", "B", "N", "M"];
const row5_special_chars = ["@", ".", "_", "-"];

export default function DigitarEmail() {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);
  const [imageHeight, setImageHeight] = useState<string>("h-[386px]");
  const [lTop, setLTop] = useState<number>(0);

  const router = useNavigate();

  const validateEmail = (email: string): boolean => {
    if (email.includes(" ")) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const redirectPage = () => {
    setEmail("maauriciopiress@gmail.com")
    if (!validateEmail(email)) {
      setError("Esse e-mail não é válido");
      setTimeout(() => setError(null), 5000);
      return;
    }
    console.log(`E-mail verificado: ${email}`);
    router(`/dados/?email=${email}`);

  };

  const handleKeyPress = (key: string) => {
    setEmail((prev) => prev + key.toLowerCase());
  };

  const handleBackspace = () => {
    setEmail((prev) => prev.slice(0, -1));
  };

  const Key = ({
    children,
    onClick,
    className = "",
  }: {
    children: string;
    onClick: (key: string) => void;
    className?: string;
  }) => (
    <button
      onClick={() => onClick(children)}
      className={`h-12 flex-1 basis-[8%] bg-white text-black text-xl font-semibold rounded-md shadow hover:bg-gray-100 transition-transform active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <Template w_image={imageHeight} l_top={lTop}>
      <>
        <h1 className="text-2xl font-bold text-center text-white">
          Para continuarmos, digite o seu e-mail
        </h1>

        {error && (
          <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 bg-red-100 border-red-400 text-red-700 text-2xl px-8 py-4 rounded shadow-lg text-center w-[90%] max-w-lg">
            {error}
          </div>
        )}

        <div className="p-4 w-full max-w-sm">
          <input
            type="text"
            placeholder="Digite aqui o seu e-mail"
            className="w-full h-16 text-xl px-4 text-center text-base text-[#333] bg-white border-2 border-gray-300 rounded-lg shadow-md focus:outline-none transition"
            value={email}
            onFocus={() => {
              setShowKeyboard(true);
              setImageHeight("h-[0px]");
              setLTop(30);
            }}
            readOnly
          />
        </div>

        {showKeyboard && (
          <div className="w-full max-w-4xl p-2 bg-gray-200 rounded-lg shadow-inner flex flex-col gap-1.5">
            <div className="flex gap-1.5 justify-center">
              {row1.map((key) => (
                <Key key={key} onClick={handleKeyPress}>
                  {key}
                </Key>
              ))}
            </div>
            <div className="flex gap-1.5 justify-center">
              {row2.map((key) => (
                <Key key={key} onClick={handleKeyPress}>
                  {key}
                </Key>
              ))}
            </div>
            <div className="flex gap-1.5 justify-center px-4">
              {row3.map((key) => (
                <Key key={key} onClick={handleKeyPress}>
                  {key}
                </Key>
              ))}
            </div>
            <div className="flex gap-1.5 justify-center px-12">
              {row4.map((key) => (
                <Key key={key} onClick={handleKeyPress}>
                  {key}
                </Key>
              ))}
            </div>
            <div className="flex gap-1.5 justify-center">
              {row5_special_chars.map((key) => (
                <Key key={key} onClick={handleKeyPress} className="!basis-16">
                  {key}
                </Key>
              ))}

              <button
                onClick={handleBackspace}
                className="h-12 basis-24 bg-red-500 text-white font-bold rounded-md shadow hover:bg-red-600 transition-transform active:scale-95"
              >
                Apagar
              </button>
            </div>
          </div>
        )}
        <div className="m-4">
          <button
            className={`font-bold rounded-lg text-lg w-64 h-16 bg-[#f1f1f1] text-[#333333] flex items-center justify-center shadow-xl hover:bg-[#2e2e2e] transition duration-300`}
            onClick={redirectPage}
          >
            Verificar E-mail
          </button>
        </div>
      </>
    </Template>
  );
}
