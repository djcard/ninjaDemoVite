import {useEffect,useRef} from 'react';
import {gsap } from "gsap";
import spinnerRing from "../../assets/spinnerRing3.png";
const Spinner = () => {
    const spinnerStyle = {
        zIndex:1000,
        position:"absolute",
        top:"50%",
        left:"50%",
        transform:"translate(-50%,-50%)",
        width:140,
        height:140,
        backgroundSize:"contain",backgroundImage:"url(" + spinnerRing + ")"
    }

    const ring1 = useRef();

    useEffect(()=>{
        gsap.to(ring1.current,4,{rotate: 360});
    });
    return (
        <div ref={ring1} style={spinnerStyle}>
        </div>
    )
};

export default Spinner;
