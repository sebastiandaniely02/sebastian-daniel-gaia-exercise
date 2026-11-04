import { useState } from 'react';
import UserProfile from './UserProfile';

// The slides never show WHO gives UserProfile its userId prop.
// This small parent component does that, so you can switch users.
function UserProfilePage() {
  const [userId, setUserId] = useState(null);

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
        <button onClick={() => setUserId(1)}>User 1 (John)</button>
        <button onClick={() => setUserId(2)}>User 2 (Jane)</button>
        <button onClick={() => setUserId(3)}>User 3 (does not exist)</button>
        <button onClick={() => setUserId(null)}>Clear</button>
      </div>

      <UserProfile userId={userId} />
    </div>
  );
}

export default UserProfilePage;