import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api";

function Results() {
  const [results, setResults] = useState([]);

  const fetchResults = async () => {
    try {
      const res = await API.get("/candidate/vote/count");
      setResults(res.data);
    } catch (err) {
      console.log(err.response?.data || err);
    }
  };

  useEffect(() => {
    fetchResults();

    const interval = setInterval(() => {
      fetchResults();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const totalVotes = results.reduce((sum, item) => sum + item.count, 0);
  const maxVotes = Math.max(...results.map((item) => item.count), 1);

  return (
    <section className="mx-auto max-w-5xl">
      <h2 className="mb-2 text-center text-4xl font-bold">
        Live Vote Results
      </h2>

      <p className="mb-8 text-center text-slate-400">
        Total Votes: {totalVotes}
      </p>

      <div className="space-y-5">
        {results.map((item, index) => (
          <motion.div
            key={item._id}
            className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="text-sm text-slate-400">{item.party}</p>
              </div>

              <div className="text-right">
                <span className="text-2xl font-bold text-cyan-400">
                  {item.count}
                </span>
                <p className="text-xs text-slate-400">votes</p>
              </div>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-cyan-500 transition-all duration-700"
                style={{
                  width: `${(item.count / maxVotes) * 100}%`,
                }}
              ></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Results;