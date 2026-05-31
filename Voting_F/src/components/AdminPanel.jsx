import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api";

function AdminPanel({ fetchCandidates }) {
  const [candidates, setCandidates] = useState([]);
  const [form, setForm] = useState({
    name: "",
    party: "",
    age: "",
  });

  const getCandidates = async () => {
    try {
      const res = await API.get("/candidate");
      setCandidates(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addCandidate = async (e) => {
    e.preventDefault();

    try {
      await API.post("/candidate", {
        name: form.name,
        party: form.party,
        age: Number(form.age),
      });

      alert("Candidate added successfully");
      setForm({ name: "", party: "", age: "" });
      getCandidates();
      fetchCandidates();
    } catch (err) {
      alert(err.response?.data?.message || "Candidate add failed");
    }
  };

  const deleteCandidate = async (id) => {
    try {
      await API.delete(`/candidate/${id}`);
      alert("Candidate deleted successfully");
      getCandidates();
      fetchCandidates();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  useEffect(() => {
    getCandidates();
  }, []);

  return (
    <section className="mx-auto max-w-5xl">
      <h2 className="mb-2 text-center text-4xl font-bold">Admin Panel</h2>
      <p className="mb-8 text-center text-slate-400">
        Admin can add and delete candidates. Admin cannot vote.
      </p>

      <motion.form
        onSubmit={addCandidate}
        className="mb-8 grid gap-4 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl md:grid-cols-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <input
          className="input"
          placeholder="Candidate Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="input"
          placeholder="Party Name"
          required
          value={form.party}
          onChange={(e) => setForm({ ...form, party: e.target.value })}
        />

        <input
          className="input"
          placeholder="Age"
          type="number"
          required
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />

        <button className="rounded-xl bg-cyan-500 font-bold text-slate-950 transition hover:bg-cyan-400">
          Add
        </button>
      </motion.form>

      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[600px] text-left">
          <thead className="bg-cyan-500 text-slate-950">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Party</th>
              <th className="p-4">Age</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {candidates.map((c) => (
              <tr key={c._id} className="border-t border-white/10">
                <td className="p-4">{c.name}</td>
                <td className="p-4">{c.party}</td>
                <td className="p-4">{c.age || "N/A"}</td>
                <td className="p-4">
                  <button
                    onClick={() => deleteCandidate(c._id)}
                    className="rounded-lg bg-red-500 px-4 py-2 transition hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AdminPanel;