import { useState } from "react";
import { motion } from "framer-motion";
import API from "../api";

function Auth({ type, setCurrentUser, setPage }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    mobile: "",
    address: "",
    aadharCardNumber: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (type === "login") {
        const res = await API.post("/user/login", {
  aadharCardNumber: form.aadharCardNumber,
  password: form.password,
});

        localStorage.setItem("token", res.data.token);

        const profile = await API.get("/user/profile");
        setCurrentUser(profile.data.user);

        if (profile.data.user.role === "admin") {
          setPage("admin");
        } else {
          setPage("candidates");
        }
      } else {
        const res = await API.post("/user/signup", {
  name: form.name,
  age: Number(form.age),
  email: form.email,
  mobile: form.mobile,
  address: form.address,
  aadharCardNumber: form.aadharCardNumber,
  password: form.password,
  role: "voter",
});

        localStorage.setItem("token", res.data.token);
        setCurrentUser(res.data.response);
        setPage("candidates");
      }
    } catch (err) {
      alert(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  return (
    <motion.div
      className="mx-auto max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="mb-6 text-center text-3xl font-bold">
        {type === "login" ? "Login" : "Create Account"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {type === "signup" && (
          <>
            <input
              className="input"
              placeholder="Full Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="input"
              placeholder="Age"
              type="number"
              required
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
            />

            <input
              className="input"
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              className="input"
              placeholder="Mobile"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            />

            <input
              className="input"
              placeholder="Address"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </>
        )}

        <input
          className="input"
          placeholder="Aadhar Card Number"
          required
          maxLength="12"
          value={form.aadharCardNumber}
          onChange={(e) =>
            setForm({
              ...form,
              aadharCardNumber: e.target.value.replace(/\D/g, ""),
            })
          }
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="w-full rounded-xl bg-cyan-500 py-3 font-bold text-slate-950 transition hover:bg-cyan-400">
          {type === "login" ? "Login" : "Sign Up"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-300">
        {type === "login" ? "New user?" : "Already have account?"}{" "}
        <button
          type="button"
          className="text-cyan-400 hover:underline"
          onClick={() => setPage(type === "login" ? "signup" : "login")}
        >
          {type === "login" ? "Sign Up" : "Login"}
        </button>
      </p>
    </motion.div>
  );
}

export default Auth;