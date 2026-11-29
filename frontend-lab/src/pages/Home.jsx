import { useEffect, useState } from "react";

function Home() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
      <h1>Welcome to Frontend Lab</h1>
      <p>Learning React, Hooks, Context API and Routing.</p>
      <p>Current window width: {width}px</p>
    </div>
  );
}

export default Home;