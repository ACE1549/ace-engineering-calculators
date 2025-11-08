
import React, { useState, useRef, useMemo } from 'react';

interface Pillar3DViewerProps {
    pillarSideCm: number;
    foundationDepthMeters: number;
}

export const Pillar3DViewer: React.FC<Pillar3DViewerProps> = ({ pillarSideCm, foundationDepthMeters }) => {
    const [rotation, setRotation] = useState({ x: -25, y: 35 });
    const [isDragging, setIsDragging] = useState(false);
    const lastMousePos = useRef({ x: 0, y: 0 });

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        const deltaX = e.clientX - lastMousePos.current.x;
        const deltaY = e.clientY - lastMousePos.current.y;

        setRotation(prev => ({
            x: prev.x - deltaY * 0.5,
            y: prev.y + deltaX * 0.5,
        }));
        lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUpOrLeave = () => {
        setIsDragging(false);
    };

    const viz = useMemo(() => {
        const PILLAR_HEIGHT_ABOVE_GROUND = 3.0; // Assumed 3m pillar height for visualization
        const VIEWPORT_MAX_HEIGHT = 180; // px

        const totalRealHeight = PILLAR_HEIGHT_ABOVE_GROUND + foundationDepthMeters;
        const scale = VIEWPORT_MAX_HEIGHT / totalRealHeight;
        
        const pillarWidth = (pillarSideCm / 100) * scale;

        return {
            pillar: {
                width: pillarWidth,
                height: PILLAR_HEIGHT_ABOVE_GROUND * scale,
                depth: pillarWidth,
            },
            foundation: {
                width: pillarWidth,
                height: foundationDepthMeters * scale,
                depth: pillarWidth,
            },
        };
    }, [pillarSideCm, foundationDepthMeters]);

    const Cuboid: React.FC<{ dims: { width: number, height: number, depth: number }, color: string }> = ({ dims, color }) => (
        <div 
            className="relative" 
            style={{ 
                width: dims.width, 
                height: dims.height,
                transformStyle: 'preserve-3d' 
            }}>
            <div className={`absolute w-full h-full ${color}`} style={{ transform: `translateZ(${dims.depth / 2}px)` }}></div>
            <div className={`absolute w-full h-full ${color}`} style={{ transform: `rotateY(180deg) translateZ(${dims.depth / 2}px)` }}></div>
            <div className={`absolute h-full ${color}/80`} style={{ width: dims.depth, transform: `rotateY(90deg) translateZ(${dims.width - dims.depth/2}px)` }}></div>
            <div className={`absolute h-full ${color}/80`} style={{ width: dims.depth, transform: `rotateY(-90deg) translateZ(${dims.depth / 2}px)` }}></div>
            <div className={`absolute w-full ${color}/70`} style={{ height: dims.depth, transform: `rotateX(90deg) translateZ(${dims.depth/2}px)` }}></div>
            <div className={`absolute w-full ${color}/70`} style={{ height: dims.depth, transform: `rotateX(-90deg) translateZ(${dims.height - dims.depth/2}px)` }}></div>
        </div>
    );

    return (
        <div 
            className="w-full h-80 bg-gray-900/50 rounded-lg flex items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-hidden"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
        >
            <div style={{ perspective: '1000px' }}>
                <div className="relative" style={{ transformStyle: 'preserve-3d', transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}>
                    {/* Ground Plane */}
                    <div 
                        className="absolute bg-gray-700/30 border border-gray-600"
                        style={{
                            width: 200,
                            height: 200,
                            transform: 'translate(-50%, -50%) rotateX(90deg)',
                        }}
                    ></div>

                    {/* Pillar */}
                    <div className="absolute" style={{ transform: `translate3d(-50%, -100%, 0)`}}>
                         <Cuboid dims={viz.pillar} color="bg-gray-500"/>
                    </div>

                    {/* Foundation */}
                     <div className="absolute" style={{ transform: 'translate(-50%, 0, 0)'}}>
                         <Cuboid dims={viz.foundation} color="bg-cyan-800"/>
                    </div>
                    
                     {/* Labels */}
                    <div className="absolute text-white text-xs" style={{transform: `translate3d(${-viz.pillar.width/2}px, ${-viz.pillar.height}px, ${viz.pillar.depth}px) rotateY(-90deg) translateX(10px)`}}>
                        <span className="bg-black/50 px-1 py-0.5 rounded">{pillarSideCm.toFixed(4)} cm</span>
                    </div>
                     <div className="absolute text-white text-xs" style={{transform: `translate3d(${viz.pillar.width/2 + 10}px, 0, 0)`}}>
                        <span className="bg-black/50 px-1 py-0.5 rounded">{foundationDepthMeters.toFixed(4)} m</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
