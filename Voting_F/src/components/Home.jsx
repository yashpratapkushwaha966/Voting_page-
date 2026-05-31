import { motion } from "framer-motion";

function Home({ setPage }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-2">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-400">
            Secure Online Voting System
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
            Vote Smart, <br />
            Vote Securely
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base text-slate-400 sm:text-lg md:mx-0">
            Welcome to VoteSecure. Here voters can login with their Aadhar card
            number, view candidates, and vote only one time.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <button
              onClick={() => setPage("login")}
              className="rounded-xl bg-cyan-500 px-7 py-3 font-bold text-slate-950 transition hover:bg-cyan-400"
            >
              Login to Vote
            </button>

            <button
              onClick={() => setPage("signup")}
              className="rounded-xl border border-cyan-400 px-7 py-3 font-bold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
            >
              Create Account
            </button>


          </div>
        </motion.div>

        <motion.div
          className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-8"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-6 text-2xl font-bold text-cyan-400 sm:text-3xl">
            Voting Rules
          </h2>

          <div className="space-y-4 text-sm text-slate-300 sm:text-base">
            <p>✅ User must signup with a valid 12 digit Aadhar card number.</p>
            <p>✅ User can login only with Aadhar card number and password.</p>
            <p>✅ One voter can vote only one candidate.</p>
            <p>✅ After voting, user cannot vote again.</p>
            <p>✅ Admin can add, update and delete candidates.</p>
            <p>✅ Admin cannot vote in the election.</p>
            <p>✅ Live results are sorted by highest vote count.</p>
            <p>✅ User can change password after login.</p>
          </div>
        </motion.div>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        <Feature title="Secure Login" desc="Login using Aadhar card number." />
        <Feature title="One Vote Only" desc="Every voter can vote only once." />
        <Feature title="Live Results" desc="Check real-time vote counting." />
      </div>
    </section>
  );
}

function Feature({ title, desc }) {
  return (
    <motion.div
      className="rounded-3xl border border-white/10 bg-white/10 p-6 text-center backdrop-blur-xl"
      whileHover={{ y: -8 }}
    >
      <h3 className="mb-2 text-xl font-bold text-cyan-400 sm:text-2xl">
        {title}
      </h3>
      <p className="text-sm text-slate-400 sm:text-base">{desc}</p>
    </motion.div>
  );
}

export default Home;