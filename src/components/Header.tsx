export default function Header() {
  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="flex justify-between">
        <div className="font-bold">Logo</div>
        <div>
          <a className="mr-4" href="#features">
            Features
          </a>
          <a href="#testimonials">Testimonials</a>
        </div>
      </nav>
    </header>
  );
}
