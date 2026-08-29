export default function Button({ type, className, children, onClick }) {
  return (
    <button
      type={type || "text"}
      onClick={onClick}
      className={`${className} border border-gray-300 text-white rounded-xl p-2 hover:cursor-pointer`}
    >
      {children}
    </button>
  );
}
