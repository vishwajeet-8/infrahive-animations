import { Component } from "@/components/ui/orb";

const DemoOne = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="w-40 h-40 md:w-72 md:h-72 rounded-full overflow-hidden bg-black">
        <Component
          hoverIntensity={0.6}
          rotateOnHover={true}
          hue={240}
          forceHoverState={false}
        />
      </div>
    </div>
  );
};

export { DemoOne };
