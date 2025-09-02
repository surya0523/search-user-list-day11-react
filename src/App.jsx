// App.jsx
// Root component that renders the SearchUserList.
// இந்த App component user list-ஐ search பண்ணி காட்டும்.

import React from 'react';
import SearchUserList from './components/SearchUserList';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <SearchUserList />
    </div>
  );
}

export default App;
