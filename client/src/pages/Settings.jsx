import { useAuth } from '../context/AuthContext'
import { LogOut, User, Mail, Shield } from 'lucide-react'

const Settings = () => {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-[800px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account preferences</p>
      </div>

      {/* Profile Section */}
      <div className="glass-card p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-6">Profile</h2>
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 text-center sm:text-left">
          <img
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}&backgroundColor=b6e3f4`}
            alt="Avatar"
            className="w-20 h-20 rounded-2xl border-2 border-primary-100 shadow-sm"
          />
          <div>
            <h3 className="text-xl font-bold text-gray-900">{user?.name}</h3>
            <p className="text-sm text-gray-500">{user?.email}</p>
            <p className="text-xs text-primary-500 font-medium mt-1">Free Plan</p>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white">
            <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary-500">
              <User size={18} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium">Full Name</p>
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
              <Mail size={18} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium">Email</p>
              <p className="text-sm font-medium text-gray-900">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white">
            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-500">
              <Shield size={18} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium">Account ID</p>
              <p className="text-sm font-mono text-gray-500">{user?._id}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="glass-card p-6 border-red-100">
        <h2 className="font-bold text-gray-900 mb-2">Danger Zone</h2>
        <p className="text-sm text-gray-500 mb-4">Once you log out, you will need to sign in again.</p>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 transition-colors"
        >
          <LogOut size={16} /> Log Out
        </button>
      </div>
    </div>
  );
};

export default Settings;
