"use client";

import Image from "next/image";

export function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] opacity-40">
            <div className="relative w-full h-full">
                <Image 
                    src="https://images.unsplash.com/photo-1553909489-cd47e0907910?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzYW5kd2ljaHxlbnwwfHx8fDE3NjIyOTU0NTN8MA&ixlib=rb-4.1.0&q=80&w=2048"
                    alt="Delicious sandwich"
                    fill
                    className="object-cover rounded-[50%] blur-sm"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] opacity-30">
             <div className="relative w-full h-full">
                <Image 
                    src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGJvd2x8ZW58MHx8fHwxNzYyMDIxMjE5fDA&ixlib=rb-4.1.0&q=80&w=2048"
                    alt="Fresh salad bowl"
                    fill
                    className="object-cover rounded-[50%] blur-sm"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
        </div>
    </div>
  );
}
