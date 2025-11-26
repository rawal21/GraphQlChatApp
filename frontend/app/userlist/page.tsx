"use client";

import { MessageSquare, Search } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useUser } from "../hooks/authhook";
import { useRouter } from "next/navigation";

interface User {
id: string;
username: string;
status?: string;
avatar?: string;
lastMessage?: string;
lastMessageTime?: string;
}

interface IRes {
  fetchUser : User[];
}

interface UserListPageProps {
onSelectUser?: (user: User) => void;
}

export default function UserListPage({ onSelectUser }: UserListPageProps) {
const { data, loading, error } = useUser();
const [searchQuery, setSearchQuery] = useState("");
const [users, setUsers] = useState<User[]>([]);

const router = useRouter();

useEffect(() => {
if (data?.fetchUser) {
const mappedUsers = data.fetchUser.map((u: User) => ({
id: u.id,
username: u.username,
avatar: u.username.slice(0, 2).toUpperCase(),
status: "Active now", // default status, could integrate real online status later
}));
setUsers(mappedUsers);
}
}, [data]);

const filteredUsers = users.filter((user) =>
user.username.toLowerCase().includes(searchQuery.toLowerCase())
);

const getStatusColor = (status?: string) => {
if (status === "Active now") return "bg-green-500";
if (status?.includes("Active")) return "bg-yellow-500";
return "bg-gray-400";
};

if (loading) return <div className="p-4 text-center text-muted-foreground">Loading users...</div>;
if (error) return <div className="p-4 text-center text-destructive-foreground">{error.message}</div>;

return ( <main className="flex h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50"> <div className="w-full max-w-md mx-auto flex flex-col bg-white/50 backdrop-blur-sm">
{/* Header */} <div className="border-b border-gray-200/50 px-6 py-6"> <div className="flex items-center gap-2 mb-6"> <MessageSquare className="w-6 h-6 text-purple-600" /> <h1 className="text-2xl font-bold text-gray-900">Messages</h1> </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-gray-100 border-0 rounded-full pl-10 pr-4 py-2.5 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>
    </div>

    {/* Users List */}
    <div className="flex-1 overflow-y-auto">
      {filteredUsers.length > 0 ? (
        filteredUsers.map((user) => (
          <button
            key={user.id}
            onClick={() => router.push(`/chat/${user.username}`) }
            className="w-full px-6 py-3 border-b border-gray-100/50 hover:bg-gray-50/50 transition-colors text-left"
          >
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                  {user.avatar}
                </div>
                <div
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(
                    user.status
                  )}`}
                />
              </div>

              {/* User Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 text-sm">{user.username}</h3>
                  {user.lastMessageTime && (
                    <span className="text-xs text-gray-500">{user.lastMessageTime}</span>
                  )}
                </div>
                {user.status && <p className="text-xs text-gray-500 truncate">{user.status}</p>}
                {user.lastMessage && (
                  <p className="text-xs text-gray-600 truncate mt-1">{user.lastMessage}</p>
                )}
              </div>
            </div>
          </button>
        ))
      ) : (
        <div className="flex items-center justify-center h-full text-gray-500 text-sm">
          No users found
        </div>
      )}
    </div>
  </div>
</main>

);
}
