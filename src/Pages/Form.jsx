import { useNavigate } from "react-router";
import { useState } from "react";
import Button from "../Components/Button";
import lists from "../data/lists";
import initialFormState from "../data/initialFormState";

export default function Form() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center w-full  ">
      <div className="shadow-2xl font-bold">
        <Head />
        <Body />
      </div>
    </div>
  );
}

function Head() {
  return (
    <h1 className="bg-blue-500 max-w-full text-center text-2xl md:text-3xl    text-white p-4">
      Create Account
    </h1>
  );
}
function Body() {
  const [formData, setFormData] = useState(initialFormState);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  function handleReset() {
    setFormData(initialFormState);
    setErrorMessage("");
  }
  function handleSubmit(e) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Invalid Confirmed Password !");
      return;
    }

    const registeredUser = { ...formData };
    console.log("User registered successfully:", registeredUser);

    setErrorMessage("");
    alert("The Accound has been created 🎉");

    navigate("/");
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 text-blue-700 flex flex-col gap-4"
    >
      {errorMessage && (
        <div className="bg-red-100 border border-red-400 text-red-600 p-2 rounded text-center text-sm font-normal">
          {errorMessage}
        </div>
      )}

      <Inputs lists={lists} formData={formData} handleChange={handleChange} />
      <GenderAndBirth formData={formData} handleChange={handleChange} />
      <Buttons onReset={handleReset} onBack={() => navigate("/")} />
    </form>
  );
}
function Inputs({ lists, formData, handleChange }) {
  return (
    <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
      {lists.map((list) => (
        <div key={list.id} className="flex flex-col gap-1">
          <Label htmlFor={list.id}>{list.label}</Label>
          <input
            id={list.id}
            name={list.name}
            type={list.type}
            placeholder={list.placeholder}
            value={formData[list.name]}
            onChange={handleChange}
            required
            className="hover:shadow font-light border text-black border-gray-300 rounded-md focus:outline-none focus:border-blue-500 p-2 w-full"
          />
        </div>
      ))}
    </div>
  );
}
function GenderAndBirth({ formData, handleChange }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
      <div className="flex flex-col gap-1">
        <Label>Gender:</Label>
        <div className="flex items-center gap-4 py-2">
          <label className="flex items-center gap-1 cursor-pointer text-sm text-gray-700 font-normal">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={formData.gender === "male"}
              onChange={handleChange}
              required
            />
            Male
          </label>
          <label className="flex items-center gap-1 cursor-pointer text-sm text-gray-700 font-normal">
            <input
              type="radio"
              name="gender"
              value="female"
              checked={formData.gender === "female"}
              onChange={handleChange}
            />
            Female
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="birthdate">Birthdate:</Label>
        <input
          id="birthdate"
          name="birthdate"
          type="date"
          value={formData.birthdate}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-700 font-normal"
        />
      </div>
    </div>
  );
}
function Label({ children, htmlFor, className }) {
  return (
    <label htmlFor={htmlFor} className={`block font-bold ${className}`}>
      {children}
    </label>
  );
}
function Buttons({ onReset }) {
  return (
    <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-100">
      <div className="flex gap-3 ">
        <Button
          type="button"
          onClick={onReset}
          className="bg-gray-500 hover:bg-gray-600 px-4"
        >
          Reset
        </Button>
        <Button
          type="submit"
          className="bg-[#1877f2] hover:bg-blue-600 px-4 font-bold"
        >
          Register
        </Button>
      </div>
    </div>
  );
}
