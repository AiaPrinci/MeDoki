import TextLoop from './TextLoop';
import { useState, useEffect } from 'react';

function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const onResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return size;
}

const Slider = () => {
    const { width, height } = useWindowSize();

    return (
        <TextLoop 
            text="MeDoki ✦ Simple ✦ Easy"
            shape="wave"
            speed={90}
            direction="forward"
            separator="✦"
            curviness={90}
            tilt={0}
            fontSize={32}
            fontWeight={800}
            letterSpacing={1}
            uppercase={false}
            ribbon
            ribbonColor="#0070C0"
            ribbonWidth={48}
            edgeFade={0}
            cross={false}
            crossAngle={16}
            draggable={true}
            scrollBoost={0}
            pauseOnHover={false}
            outline={false}
            outlineWidth={1.5}
            viewWidth={width <= 800 ? 400 : 1200}
            viewHeight={200}
        />
)};

export default Slider;