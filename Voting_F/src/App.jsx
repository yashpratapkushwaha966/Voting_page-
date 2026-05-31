import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Auth from "./components/Auth";
import CandidateCard from "./components/CandidateCard";
import Results from "./components/Results";
import AdminPanel from "./components/AdminPanel";
import ChangePassword from "./components/ChangePassword";
import API from "./api";

function App() {
  const [page, setPage] = useState("home");
  const [currentUser, setCurrentUser] = useState(null);
  const [candidates, setCandidates] = useState([]);

  const isAdmin = currentUser?.role === "admin";

  const fetchCandidates = async () => {
    try {
      const res = await API.get("/candidate");
      setCandidates(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const voteCandidate = async (id) => {
    try {
      await API.get(`/candidate/vote/${id}`);
      alert("Vote submitted successfully");

      const profile = await API.get("/user/profile");
      setCurrentUser(profile.data.user);

      fetchCandidates();
      setPage("results");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Vote failed"
      );
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setCurrentUser(null);
    setPage("home");
  };

  useEffect(() => {
    if (currentUser) {
      fetchCandidates();
    }
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar
        setPage={setPage}
        currentUser={currentUser}
        logout={logout}
        isAdmin={isAdmin}
      />

      <main className="px-4 py-10">
        {!currentUser && page === "home" && <Home setPage={setPage} />}

        {!currentUser && page === "login" && (
          <Auth
            type="login"
            setCurrentUser={setCurrentUser}
            setPage={setPage}
          />
        )}

        {!currentUser && page === "signup" && (
          <Auth
            type="signup"
            setCurrentUser={setCurrentUser}
            setPage={setPage}
          />
        )}

        {currentUser && page === "candidates" && (
          <section className="mx-auto max-w-7xl">
            <h2 className="mb-2 text-center text-4xl font-bold">
              Candidate List
            </h2>

            <p className="mb-8 text-center text-slate-400">
              Choose one candidate. After voting you cannot vote again.
            </p>

            {currentUser.isVoted && (
              <p className="mb-6 text-center text-green-400">
                You have already voted.
              </p>
            )}

            <div className="grid gap-6 md:grid-cols-3">
              {candidates.map((candidate) => (
                <CandidateCard
                  key={candidate._id}
                  candidate={candidate}
                  currentUser={currentUser}
                  voteCandidate={voteCandidate}
                  isAdmin={isAdmin}
                />
              ))}
            </div>
          </section>
        )}

        {page === "results" && <Results />}

        {currentUser && page === "change-password" && !isAdmin && (
          <ChangePassword />
        )}

        {currentUser && page === "admin" && isAdmin && (
          <AdminPanel fetchCandidates={fetchCandidates} />
        )}
      </main>
    </div>
  );
}

export default App;