function Header({ theme, toggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <header className="mb-10 w-full relative">
      <div className="absolute top-0 right-0 flex items-start">
        <button 
          onClick={toggleTheme} 
          className={`border p-2 rounded-md transition-colors text-sm font-semibold flex items-center justify-center cursor-pointer opacity-80 hover:opacity-100 ${isDark ? 'bg-[#3b4141] border-[#4b5252] text-neutral-200' : 'bg-neutral-100 border-neutral-300 text-neutral-800'}`}
          aria-label="Перемикач теми"
        >
          {isDark ? '☀️ Світла' : '🌙 Темна'}
        </button>
      </div>
      <h1 className={`text-5xl md:text-6xl font-light leading-none mb-3 uppercase tracking-tight mt-12 md:mt-0 ${isDark ? 'text-gray-100' : 'text-black'}`}>
        Олександр
      </h1>
      <p className={`text-xl md:text-[1.3rem] font-normal uppercase tracking-wide mb-0 ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
        Студент / Початківець Web-розробник
      </p>
      <nav className="hidden">
          <ul>
              <li><a href="#about">Про мене</a></li>
              <li><a href="#experience">Досвід роботи</a></li>
              <li><a href="#skills">Навички</a></li>
              <li><a href="#education">Освіта</a></li>
          </ul>
      </nav>
    </header>
  );
}
export default Header;