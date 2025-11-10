import React from 'react';
import './App.css'



const Profile = () => {
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://i.pravatar.cc/150?img=3'
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <img 
        src={user.avatar} 
        alt={user.name} 
        style={{ borderRadius: '50%', width: '120px', height: '120px' }}
      />
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
};

export default Profile;
