"use client";
import { useState } from 'react';
import { FaThumbsUp } from 'react-icons/fa'; 

export default function Home() {
  const [likes, setLikes] = useState(0);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f2f5'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '20px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#333', marginBottom: '20px' }}>
          Total des likes
        </h1>
        <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px' }}>
          {likes}
        </div>
        <button
          onClick={() => setLikes(likes + 1)}
          style={{
            padding: '12px 30px',
            fontSize: '18px',
            backgroundColor: '#1877f2',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            margin: '0 auto'
          }}
        >
          <FaThumbsUp size={20} />
          J'aime ({likes})
        </button>
      </div>
    </div>
  );
}