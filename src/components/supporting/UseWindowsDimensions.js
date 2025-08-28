import { useState, useEffect } from 'react';

export const getWindowDimensions = () => {
    const { clientWidth: width, clientHeight: height } = window;

    return {
        width,
        height
    };
};

export const useWindowsDimensions = () => {
    const [windowDimensions, setWindowDimensions] = useState(getWindowDimensions());

    const handleResize= () => {
        setWindowDimensions(getWindowDimensions());
        console.dir(windowDimensions);
    }

    useEffect(() => {
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return windowDimensions;
};

export default useWindowsDimensions;
