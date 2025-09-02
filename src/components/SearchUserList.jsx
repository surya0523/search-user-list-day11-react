// components/SearchUserList.jsx
// This component fetches user data and filters it by search input.
// இந்த component API-இல் இருந்து user list-ஐ fetch பண்ணி, input மூலம் filter பண்ணும்.

import React, { useEffect, useState } from 'react';

const SearchUserList = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  // Fetch user data from API
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error('Error fetching users:', err));
  }, []);

  // Filter users based on search input
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-4">🔍 Search User List</h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 mb-6 border rounded shadow-sm"
      />

      {/* Filtered User List */}
      <ul className="space-y-4">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <li key={user.id} className="bg-white shadow-md rounded-lg p-4">
              <h3 className="text-lg font-semibold">{user.name}</h3>
              <p className="text-gray-600">📧 {user.email}</p>
              <p className="text-gray-600">📞 {user.phone}</p>
              <p className="text-gray-600">🏠 {user.address.city}</p>
              <p className="text-gray-600">🏢 {user.company.name}</p>
            </li>
          ))
        ) : (
          <p className="text-center text-red-500 font-medium">No users found!</p>
        )}
      </ul>
    </div>
  );
};

export default SearchUserList;
