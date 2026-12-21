import TextLoop from './TextLoop';

const Slider = () => (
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
    />
);

export default Slider;