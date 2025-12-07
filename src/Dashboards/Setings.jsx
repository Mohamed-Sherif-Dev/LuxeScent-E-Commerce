import { useState } from "react";
import { motion } from "framer-motion";
import { FiUser, FiLock, FiBell, FiAlertTriangle, FiCamera } from "react-icons/fi";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="pt-32 pb-20 px-6 max-w-5xl mx-auto text-white">

      {/* Title */}
      <h1 className="text-4xl font-bold font-['Playfair_Display'] mb-10">
        Account <span className="text-yellow-400">Settings</span>
      </h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-10 border-b border-white/10 pb-3">
        {[
          { id: "profile", label: "Profile", icon: <FiUser /> },
          { id: "security", label: "Security", icon: <FiLock /> },
          { id: "notifications", label: "Notifications", icon: <FiBell /> },
          { id: "danger", label: "Danger Zone", icon: <FiAlertTriangle /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 flex items-center gap-2 rounded-lg transition 
            ${activeTab === tab.id ? "bg-yellow-400 text-black" : "bg-white/10 text-white"} `}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl p-8"
      >
        {activeTab === "profile" && <ProfileSettings />}
        {activeTab === "security" && <SecuritySettings />}
        {activeTab === "notifications" && <NotificationSettings />}
        {activeTab === "danger" && <DangerSettings />}
      </motion.div>
    </div>
  );
};

export default Settings;


// ------------------------------------------------------
// PROFILE TAB
// ------------------------------------------------------

const ProfileSettings = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Profile Information</h2>

      {/* Avatar */}
      <div className="flex items-center gap-6 mb-8">
        <img
          src="https://i.pravatar.cc/120"
          className="w-24 h-24 rounded-full border border-white/20"
        />
        <button className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition">
          <FiCamera /> Change Photo
        </button>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div>
          <label className="text-gray-300 text-sm">Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full mt-2 p-3 rounded-lg bg-black/30 border border-white/10 text-white"
          />
        </div>

        <div>
          <label className="text-gray-300 text-sm">Email</label>
          <input
            type="text"
            placeholder="Email address"
            className="w-full mt-2 p-3 rounded-lg bg-black/30 border border-white/10 text-white"
          />
        </div>

        <div>
          <label className="text-gray-300 text-sm">Phone</label>
          <input
            type="text"
            placeholder="Phone number"
            className="w-full mt-2 p-3 rounded-lg bg-black/30 border border-white/10 text-white"
          />
        </div>

        <div>
          <label className="text-gray-300 text-sm">City</label>
          <input
            type="text"
            placeholder="Your city"
            className="w-full mt-2 p-3 rounded-lg bg-black/30 border border-white/10 text-white"
          />
        </div>
      </div>

      {/* Save Button */}
      <button className="mt-8 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
        Save Changes
      </button>
    </div>
  );
};


// ------------------------------------------------------
// SECURITY TAB
// ------------------------------------------------------

const SecuritySettings = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Security</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div>
          <label className="text-gray-300 text-sm">Current Password</label>
          <input
            type="password"
            className="w-full mt-2 p-3 rounded-lg bg-black/30 border border-white/10 text-white"
          />
        </div>

        <div>
          <label className="text-gray-300 text-sm">New Password</label>
          <input
            type="password"
            className="w-full mt-2 p-3 rounded-lg bg-black/30 border border-white/10 text-white"
          />
        </div>

        <div>
          <label className="text-gray-300 text-sm">Confirm Password</label>
          <input
            type="password"
            className="w-full mt-2 p-3 rounded-lg bg-black/30 border border-white/10 text-white"
          />
        </div>
      </div>

      <button className="mt-8 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
        Update Password
      </button>
    </div>
  );
};


// ------------------------------------------------------
// NOTIFICATIONS TAB
// ------------------------------------------------------

const NotificationSettings = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-8">Notifications</h2>

      {[
        "Order updates",
        "New product releases",
        "Special discounts",
        "Security alerts",
      ].map((item) => (
        <label key={item} className="flex items-center gap-3 mb-4 cursor-pointer">
          <input type="checkbox" className="w-5 h-5" />
          <span>{item}</span>
        </label>
      ))}

      <button className="mt-8 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
        Save Preferences
      </button>
    </div>
  );
};


// ------------------------------------------------------
// DANGER ZONE TAB
// ------------------------------------------------------

const DangerSettings = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-red-400 mb-6">Danger Zone</h2>

      <div className="bg-red-500/10 border border-red-500/30 p-6 rounded-lg">
        <p className="text-gray-300 mb-4">
          Deleting your account is permanent. All your data will be removed.
        </p>

        <button className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg text-white font-semibold">
          Delete My Account
        </button>
      </div>
    </div>
  );
};