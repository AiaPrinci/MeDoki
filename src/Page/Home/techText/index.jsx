import './TechText.css';
import TechText from './TechText';

const CustomText = () => (
    <div style={{ width: '100%', position: 'relative' }}>
        <TechText
            text="MeDoki"
            fontWeight={600}
            fontSize={180}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick
            guides={false}
            letterSpacing={-0.05}
            accentColor="currentColor"
            reach={200}
            softness={0.7}
            lineStyle="dashed"
            strokeWidth={1.5}
            speed={1}
            bounce={0.4}
            selection
            labels
            color="#0070C0"
            align="center"
            draggable
            sweep
        />
    </div>
);

export default CustomText;