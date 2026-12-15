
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
    <div className="space-y-6">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold">
          Welcome to Frontend Lab
        </h1>

        <p>
          Learning React, Hooks, Context API and Routing.
        </p>

        <p>Current window width: {width}px</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold">
          Explore Our Workspace
        </h2>

       
<img
  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=75&fm=webp"
  srcSet="
    https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=480&q=75&fm=webp 480w,
    https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=75&fm=webp 800w,
    https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=75&fm=webp 1200w
  "
  sizes="(min-width: 64rem) 1024px, 100vw"
  width="1200"
  height="800"
  fetchPriority="high"
  alt="Developer workspace with laptop"
  className="w-full rounded-2xl shadow-lg"
/>

      </section>
    </div>
  );
}

export default Home;
