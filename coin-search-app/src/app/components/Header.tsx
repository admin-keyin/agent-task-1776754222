import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-secondary-black py-4 px-8 flex justify-between items-center border-b border-accent-gray">
      <div className="text-primary-white text-2xl font-bold">
        코인 가격 조회
      </div>
      <nav>
        <a href="/" className="text-secondary-white hover:text-primary-white ml-4">
          홈
        </a>
      </nav>
    </header>
  );
};

export default Header;
