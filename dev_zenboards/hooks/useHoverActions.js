import React, { useState, useRef, useEffect } from "react";

export default function useHoverActions() {
    const [hovered, setHovered] = useState(false);
    const refItem = useRef(null);

    useEffect(() => {
        const node = refItem.current;
        if (!node) return;

        const handleMouseEnter = () => setHovered(true);
        const handleMouseLeave = () => setHovered(false);

        node.addEventListener("mouseenter", handleMouseEnter);
        node.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            node.removeEventListener("mouseenter", handleMouseEnter);
            node.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return { refItem, hovered };
}
