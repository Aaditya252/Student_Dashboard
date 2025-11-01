"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const foodItems = [
  {
    src: "https://images.unsplash.com/photo-1662714208483-3480ccd2de39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8c2FsYWQlMjBib3dsfGVufDB8fHx8MTc2MTk5NDM5OXww&ixlib=rb-4.1.0&q=80&w=2048",
    alt: "Salad Bowl",
    size: 140,
    initialX: 10,
    initialY: 20,
    depth: 0.2,
  },
  {
    src: "https://images.unsplash.com/photo-1694953593181-6ce423500712?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxjdXJyeSUyMHJpY2V8ZW58MHx8fHwxNzYyMDIxMDUxfDA&ixlib=rb-4.1.0&q=80&w=2048",
    alt: "Rice Plate",
    size: 180,
    initialX: 80,
    initialY: 60,
    depth: 0.6,
  },
  {
    src: "https://images.unsplash.com/photo-1554521948-6891dbc1cde7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8cGFuY2FrZXMlMjBzeXJ1cHxlbnwwfHx8fDE3NjIwMDM3MDl8MA&ixlib=rb-4.1.0&q=80&w=2048",
    alt: "Pancakes",
    size: 120,
    initialX: 30,
    initialY: 70,
    depth: 0.9,
  },
  {
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGJvd2x8ZW58MHx8fHwxNzYyMDIxMjE5fDA&ixlib=rb-4.1.0&q=80&w=2048",
    alt: "Fresh Salad Bowl",
    size: 160,
    initialX: 5,
    initialY: 80,
    depth: 0.4,
  },
  {
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGJvd2x8ZW58MHx8fHwxNzYyMDIxMjE5fDA&ixlib=rb-4.1.0&q=80&w=2048",
    alt: "Another Salad Bowl",
    size: 200,
    initialX: 70,
    initialY: 10,
    depth: 0.3,
  },
];

export function FloatingFood() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);


    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!isClient) {
    return null;
  }

  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  return (
    <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden">
      {foodItems.map((food) => {
        const moveX = (mousePosition.x / windowWidth - 0.5) * food.depth * 100;
        const moveY = ((mousePosition.y - scrollPosition) / windowHeight - 0.5) * food.depth * 100;
        const scrollY = scrollPosition * food.depth * 0.5;

        return (
          <div
            key={food.alt}
            className="absolute"
            style={{
              width: `${food.size}px`,
              height: `${food.size}px`,
              left: `${food.initialX}%`,
              top: `${food.initialY}%`,
              transform: `translate(${moveX}px, ${moveY + scrollY}px)`,
              transition: 'transform 0.1s linear'
            }}
          >
            <Image
              src={food.src}
              alt={food.alt}
              fill
              className="rounded-full shadow-2xl object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        );
      })}
    </div>
  );
}
