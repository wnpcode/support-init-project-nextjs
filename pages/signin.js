import UnauthLayout from "../components/UnauthLayout";
import { useState } from "react";
import { useRouter } from "next/router";

export default function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const API_BASE =
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        "https://api-reqruitment.tkilocal.biz.id";
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || data.detail || "Authentication failed");
        setLoading(false);
        return;
      }

      const token =
        data.access_token ||
        data.token ||
        data.accessToken ||
        (data.data && data.data.token);
      if (!token) {
        setError("No token returned from server");
        setLoading(false);
        return;
      }

      // Persist token (adjust storage strategy as needed)
      localStorage.setItem("token", token);

      // Redirect to app
      router.push("/");
    } catch (err) {
      setError(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <UnauthLayout title="Sign in to Absensi Seleksi">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="text-sm text-gray-600">
            <input type="checkbox" className="mr-2" /> Remember me
          </label>
          <a className="text-sm text-primary" href="#">
            Forgot?
          </a>
        </div>

        {error && <div className="text-sm text-red-600">{error}</div>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-primary text-white rounded-md font-medium disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </UnauthLayout>
  );
}
