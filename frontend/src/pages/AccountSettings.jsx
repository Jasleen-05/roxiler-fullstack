import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function AccountSettings() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });
  const [address, setAddress] = useState(user?.address || "");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleAddressUpdate = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      const response = await API.put("/user/profile", { address });
      const updatedUser = response.data.user;
      localStorage.setItem("user", JSON.stringify(updatedUser));
      localStorage.setItem("role", updatedUser.role);
      setUser(updatedUser);
      setAddress(updatedUser.address || "");
      setMessage("Address updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update address.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      "Delete your account? Your ratings and any stores you own will also be deleted. This cannot be undone."
    );
    if (!confirmed) return;

    setError("");
    setDeleting(true);
    try {
      await API.delete("/user/account");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      navigate("/signup", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete account.");
      setDeleting(false);
    }
  };

  if (!user) return <p className="p-6">Account details are unavailable. Please sign in again.</p>;

  return (
    <section className="mx-auto max-w-xl space-y-6 rounded-lg bg-white p-6 text-gray-900 shadow dark:bg-gray-800 dark:text-gray-100">
      <div>
        <h1 className="text-2xl font-bold">Account settings</h1>
        <p className="mt-2"><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>

      <form onSubmit={handleAddressUpdate} className="space-y-3">
        <label htmlFor="account-address" className="block font-medium">Address</label>
        <input
          id="account-address"
          type="text"
          maxLength={400}
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          className="w-full rounded border p-2 dark:border-gray-600 dark:bg-gray-900"
          placeholder="Enter your address"
        />
        <button
          type="submit"
          disabled={saving}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save address"}
        </button>
      </form>

      {message && <p className="text-green-600 dark:text-green-400">{message}</p>}
      {error && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}

      <div className="border-t border-gray-200 pt-5 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-red-600">Delete account</h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          This permanently removes your account, ratings, and any stores you own.
        </p>
        <button
          type="button"
          onClick={handleDeleteAccount}
          disabled={deleting}
          className="mt-3 rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-60"
        >
          {deleting ? "Deleting…" : "Delete my account"}
        </button>
      </div>
    </section>
  );
}
