import { useState } from 'react'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState('light')

  return (
    <div
      className={`${theme} min-h-screen text-slate-900 bg-purple-50 dark:bg-background dark:text-white`}
    >
      {/*  Navbar */}
      <div className="bg-purple-900 text-slate-900 dark:bg-background dark:text-slate-50 flex items-center justify-between px-10 py-5">
        <div className="font-bold">Logo</div>

        {/*  Desktop nav */}
        <ul className="hidden gap-5 hidden sm:flex">
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </li>
        </ul>

        {/*  Mobile menu */}
        <button
          className="sm:hidden cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Menu
        </button>
      </div>
      {/*  Mobile nav */}
      {menuOpen && (
        <ul className="sm:hidden flex flex-col items-center justify-center gap-5 bg-slate-900 text-slate-50 py-5">
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </li>
        </ul>
      )}

      {/*  Body */}
      <div className="px-10">
        <div className="bg-green-100 dark:bg-purple-800 py-10 my-10">
          <p className="text-5xl font-bold text-center">Hello World!</p>
        </div>

        <div className="mb-10 grid lg:grid-cols-4 sm:grid-cols-3 sm:text-lg text-2xl grid-cols-2 text-white gap-2">
          <div className="bg-slate-500 p-4 rounded">Feature One</div>
          <div className="bg-slate-500 p-4 rounded">Feature Two</div>
          <div className="bg-slate-500 p-4 rounded">Feature Three</div>
          <div className="bg-slate-500 p-4 rounded">Feature Four</div>
          <div className="bg-slate-500 p-4 rounded">Feature Five</div>
          <div className="bg-slate-500 p-4 rounded">Feature Six</div>
        </div>
        <button className="bg-red-900 p-4 rounded text-white hover:bg-red-600 hover:scale-105 transition-all duration-300">
          This is a button
        </button>
      </div>
    </div>
  )
}

export default App
