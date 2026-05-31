function Navbar({ setPage, currentUser, logout, isAdmin }) {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <h1
          onClick={() => setPage("home")}
          className="cursor-pointer text-center text-2xl font-bold text-cyan-400 md:text-left"
        >
          VoteSecure
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-3 md:justify-end">
          <button onClick={() => setPage("home")} className="btn">
            Home
          </button>

          <button onClick={() => setPage("results")} className="btn">
            Live Results
          </button>

          {!currentUser ? (
            <>
              <button onClick={() => setPage("login")} className="btn">
                Login
              </button>

              <button onClick={() => setPage("signup")} className="btn">
                Sign Up
              </button>
            </>
          ) : (
            <>
              {!isAdmin && (
                <button onClick={() => setPage("candidates")} className="btn">
                  Candidates
                </button>
              )}

              {!isAdmin && (
                <button
                  onClick={() => setPage("change-password")}
                  className="btn"
                >
                  Change Password
                </button>
              )}

              {isAdmin && (
                <button onClick={() => setPage("admin")} className="btn">
                  Admin Panel
                </button>
              )}

              <button
                onClick={logout}
                className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;