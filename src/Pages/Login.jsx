import { useState } from "react";
import { useNavigate } from "react-router";
import Button from "../Components/Button";
import Link from "../Components/Link";

const account = {
  email: "admin@test",
  password: "admin@test",
};
export default function Login() {
  return (
    <div className="min-h-screen  flex flex-col md:flex-row justify-center  items-center gap-12 p-4 ">
      <LeftSide />
      <RightSide />
    </div>
  );
}

function LeftSide() {
  return (
    <div className="max-w-md  text-center md:text-left">
      <Logo />
      <Text />
    </div>
  );
}
function Logo() {
  return <h1 className="text-6xl font-bold text-blue-500">Facebook</h1>;
}

function Text() {
  return (
    <p className="text-gray-700 text-2xl ">
      Connect with friends and the world around you on Facebook.
    </p>
  );
}

function RightSide() {
  return (
    <div className="w-full max-w-sm flex flex-col gap-4 ">
      <Form />
      <Footer />
    </div>
  );
}

function Form() {
  const [email, setEmail] = useState("admin@test");
  const [password, setPassword] = useState("admin@test");

  const [isChecked, setIsChecked] = useState(false);
  const navigate = useNavigate();
  function handleEmailInput(email) {
    setEmail(email);
  }
  function handlePasswordInput(pass) {
    setPassword(pass);
  }

  function handleChecked(c) {
    setIsChecked(c);
  }
  function handleOnClick(e) {
    e.preventDefault();
    email === account.email && password === account.password
      ? navigate("/welcome")
      : alert("\tTo login\nEmail: admin@test\nPassword: admin@test");
  }
  return (
    <div className="bg-white w-full   p-4 py-6 rounded shadow-lg flex flex-col gap-4 ">
      <div className="email-password flex flex-col gap-3">
        <input
          className=" w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
          type="text"
          placeholder="Enter your Email or Phone number"
          value={email}
          onChange={(e) => handleEmailInput(e.target.value)}
        />
        <input
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
          type={`${isChecked ? "text" : "password"}`}
          placeholder="Enter your Password"
          value={password}
          onChange={(e) => handlePasswordInput(e.target.value)}
        />
      </div>
      <div className="show-password">
        <input
          id="showPassword"
          type="checkbox"
          checked={isChecked}
          className="hover:cursor-pointer"
          onChange={(e) => handleChecked(e.target.checked)}
        />
        <label
          htmlFor="showPassword"
          className="hover:cursor-pointer text-sm select-none px-2"
        >
          Show Password
        </label>
      </div>

      <div className="rest-form">
        <Button
          type="submit"
          onClick={handleOnClick}
          className="w-full bg-[#1877f2] hover:bg-blue-600 "
        >
          Login
        </Button>

        <Link
          onClick={(e) => {
            e.preventDefault();
            alert("\tTo login\nEmail: admin@test\nPassword: admin@test");
          }}
          className="text-center text-sm"
        >
          Forgot Password?
        </Link>

        <hr className="my-2 border-gray-200" />
        <Button
          onClick={(e) => {
            e.preventDefault();
            navigate("/Form");
          }}
          className="w-full bg-[#42b72a] hover:bg-green-600 "
        >
          Create a New Account
        </Button>
      </div>
    </div>
  );
}
function Footer() {
  return (
    <p className="text-center">
      <Link url="/Form">Create a page</Link> for a celebrity, brand or business.
    </p>
  );
}
