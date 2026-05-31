import { motion } from "framer-motion";

function CandidateCard({ candidate, currentUser, voteCandidate, isAdmin }) {
  return (
    <motion.div
      className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl backdrop-blur-xl"
      whileHover={{ scale: 1.04 }}
    >
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500 text-3xl font-bold text-slate-950">
        {candidate.name?.charAt(0)}
      </div>

      <h3 className="text-2xl font-bold">{candidate.name}</h3>
      <p className="text-slate-400">{candidate.party}</p>

      {candidate.age && (
        <p className="mt-2 text-sm text-slate-400">Age: {candidate.age}</p>
      )}

      <button
        disabled={currentUser?.isVoted || isAdmin}
        onClick={() => voteCandidate(candidate._id)}
        className="mt-6 w-full rounded-xl bg-cyan-500 py-3 font-bold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-white"
      >
        {isAdmin
          ? "Admin Cannot Vote"
          : currentUser?.isVoted
          ? "Already Voted"
          : "Vote Now"}
      </button>
    </motion.div>
  );
}

export default CandidateCard;