import React, { useState } from "react";

type WelcomeProps = {
  name: string;
};

const Welcome: React.FC<WelcomeProps> = ({ name }) => {
  const [count, setCount] = useState<number>(0);
  return (
    <div>
      <h2>Xin chào, {name}!</h2>
      <p>Bạn đã bấm {count} lần.</p>
      <button onClick={() => setCount(count + 1)}>Bấm tôi</button>
    </div>
  );
};

export default Welcome;
