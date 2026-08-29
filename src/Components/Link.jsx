export default function Link({ className, onClick, url, children }) {
  return (
    <a
      href={url}
      onClick={onClick}
      className={`text-[#1877f2] hover:underline hover:cursor-pointer ${className}`}
    >
      {children}
    </a>
  );
}
