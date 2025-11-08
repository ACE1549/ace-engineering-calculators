import React, { useState, useRef, useMemo } from 'react';

interface Dimension {
    width: number;
    length: number;
}

interface PlanItem extends Dimension {
    id: number;
    name: string;
}

interface ViewerProps {
    plot: Dimension;
    rooms: PlanItem[];
    bathrooms: PlanItem[];
}

const WALL_HEIGHT = 2.7; // 2.7 meters
const VIEWPORT_MAX_DIM = 300; // px

const CuboidWalls: React.FC<{ dims: { width: number, height: number, depth: number }, color: string }> = ({ dims, color }) => (
    // This container is centered on the room's floor position. Walls are placed relative to this center.
    <div className="absolute" style={{ width: 0, height: 0, transformStyle: 'preserve-3d' }}>
        {/* Back Wall */}
        <div className={`absolute ${color} opacity-70`} style={{
            width: dims.width,
            height: dims.height,
            transform: `translate3d(${-dims.width / 2}px, ${-dims.depth / 2}px, ${dims.height / 2}px)`,
            backfaceVisibility: 'hidden',
        }} />
        {/* Front Wall */}
        <div className={`absolute ${color} opacity-70`} style={{
            width: dims.width,
            height: dims.height,
            transform: `translate3d(${-dims.width / 2}px, ${dims.depth / 2}px, ${dims.height / 2}px) rotateY(180deg)`,
            backfaceVisibility: 'hidden',
        }} />
        {/* Left Wall */}
        <div className={`absolute ${color} opacity-60`} style={{
            width: dims.depth,
            height: dims.height,
            transform: `translate3d(${-dims.width / 2}px, ${-dims.depth / 2}px, ${dims.height / 2}px) rotateY(-90deg)`,
            backfaceVisibility: 'hidden',
        }} />
        {/* Right Wall */}
        <div className={`absolute ${color} opacity-60`} style={{
            width: dims.depth,
            height: dims.height,
            transform: `translate3d(${dims.width / 2}px, ${-dims.depth / 2}px, ${dims.height / 2}px) rotateY(90deg)`,
            backfaceVisibility: 'hidden',
        }} />
    </div>
);


export const FloorPlan3DViewer: React.FC<ViewerProps> = ({ plot, rooms, bathrooms }) => {
    const [rotation, setRotation] = useState({ x: -45, y: 35 });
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
        setRotation(prev => ({ x: prev.x - deltaY * 0.5, y: prev.y + deltaX * 0.5, }));
        lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUpOrLeave = () => setIsDragging(false);

    const { scale, scaledPlot, placedItems } = useMemo(() => {
        const scale = Math.min(VIEWPORT_MAX_DIM / plot.width, VIEWPORT_MAX_DIM / plot.length);
        const scaledPlot = { width: plot.width * scale, length: plot.length * scale };
        
        const allItems = [
            ...rooms.map(r => ({ ...r, type: 'room' })),
            ...bathrooms.map(b => ({ ...b, type: 'bathroom' }))
        ];

        const placedItems: { x: number, y: number, width: number, length: number, name: string, type: string }[] = [];
        let currentX = 5;
        let currentY = 5;
        let rowHeight = 0;

        allItems.forEach(item => {
            const itemWidth = item.width * scale;
            const itemLength = item.length * scale;

            if (currentX + itemWidth > scaledPlot.width - 5) {
                currentX = 5;
                currentY += rowHeight + 5;
                rowHeight = 0;
            }

            if (currentY + itemLength <= scaledPlot.length - 5) {
                placedItems.push({ x: currentX, y: currentY, width: itemWidth, length: itemLength, name: item.name, type: item.type, });
                currentX += itemWidth + 5;
                rowHeight = Math.max(rowHeight, itemLength);
            }
        });

        return { scale, scaledPlot, placedItems };
    }, [plot, rooms, bathrooms]);
    
    return (
        <div 
            className="w-full h-96 bg-gray-900/50 rounded-lg flex items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-hidden"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
        >
            <div style={{ perspective: '2000px' }}>
                <div className="relative" style={{ transformStyle: 'preserve-3d', transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}>
                    {/* Floor */}
                    <div 
                        className="absolute bg-gray-700/30 border border-gray-600"
                        style={{
                            width: scaledPlot.width,
                            height: scaledPlot.length,
                            transform: `translate3d(${-scaledPlot.width/2}px, ${-scaledPlot.length/2}px, 0) rotateX(90deg)`,
                        }}
                    ></div>
                     {/* Items */}
                    {placedItems.map((item, index) => (
                        <div key={index} style={{
                            position: 'absolute',
                            transformStyle: 'preserve-3d',
                            transform: `translate3d(${item.x - scaledPlot.width/2 + item.width/2}px, ${item.y - scaledPlot.length/2 + item.length/2}px, 0)`
                        }}>
                             <CuboidWalls 
                                dims={{ width: item.width, depth: item.length, height: WALL_HEIGHT * scale }} 
                                color={item.type === 'room' ? 'bg-teal-500/30' : 'bg-amber-500/30'}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};