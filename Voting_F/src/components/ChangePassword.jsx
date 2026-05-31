import { useState } from "react";
import { motion } from "framer-motion";
import API from "../api";

function ChangePassword() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const updatePassword = async (e) => {
    e.preventDefault();

    try {
      await API.put("/user/profile/password", form);
      alert("Password changed successfully");
      setForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      alert(err.response?.data?.error || "Password update failed");
    }
  };

  return (
    <motion.div
      className="mx-auto max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 shadow-xl backdrop-blur-xl"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="mb-6 text-center text-3xl font-bold">
        Change Password
      </h2>

      <form onSubmit={updatePassword} className="space-y-4">
        <input
          className="input"
          type="password"
          placeholder="Current Password"
          required
          value={form.currentPassword}
          onChange={(e) =>
            setForm({ ...form, currentPassword: e.target.value })
          }
        />

        <input
          className="input"
          type="password"
          placeholder="New Password"
          required
          value={form.newPassword}
          onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
        />

        <button className="w-full rounded-xl bg-cyan-500 py-3 font-bold text-slate-950 transition hover:bg-cyan-400">
          Update Password
        </button>
      </form>
    </motion.div>
  );
}

export default ChangePassword;