import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleEnter = () => {
    setIsLoading(true);
    setTimeout(() => {
      router.push('/gallery');
    }, 1000);
  };

  return (
    <div className="loading-container">
      <div className="loading-content">
        <h1 className="enter-text">HAYDEN'S WEINER</h1>
        <button 
          className={`enter-button ${isLoading ? 'loading' : ''}`}
          onClick={handleEnter}
          disabled={isLoading}
        >
          {isLoading ? '→' : 'ENTER'}
        </button>
      </div>
    </div>
  );
}