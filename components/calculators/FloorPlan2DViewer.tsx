
import React from 'react';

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

const VIEWBOX_SIZE = { width: 500, height: 500 };

export const FloorPlan2DViewer: React.FC<ViewerProps> = ({ plot, rooms, bathrooms }) => {
    
    const scale = Math.min(
        VIEWBOX_SIZE.width / plot.width, 
        VIEWBOX_SIZE.height / plot.length
    );

    const scaledPlot = {
        width: plot.width * scale,
        length: plot.length * scale
    };

    const allItems = [
        ...rooms.map(r => ({ ...r, type: 'room' })),
        ...bathrooms.map(b => ({ ...b, type: 'bathroom' }))
    ];

    // Simple packing algorithm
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
            placedItems.push({
                x: currentX,
                y: currentY,
                width: itemWidth,
                length: itemLength,
                name: item.name,
                type: item.type,
            });
            currentX += itemWidth + 5;
            rowHeight = Math.max(rowHeight, itemLength);
        }
    });

    return (
        <div className="w-full bg-gray-900/50 rounded-lg flex items-center justify-center p-4">
            <svg viewBox={`0 0 ${scaledPlot.width} ${scaledPlot.length}`} className="w-full max-w-lg aspect-square">
                <rect width={scaledPlot.width} height={scaledPlot.length} fill="#2d3748" stroke="#4a5568" strokeWidth="2" />
                <text x="10" y="20" fontSize="12" fill="#a0aec0">{`${plot.width.toFixed(4)}m x ${plot.length.toFixed(4)}m`}</text>

                {placedItems.map((item, index) => (
                    <g key={index}>
                        <rect
                            x={item.x}
                            y={item.y}
                            width={item.width}
                            height={item.length}
                            fill={item.type === 'room' ? 'rgba(56, 178, 172, 0.3)' : 'rgba(214, 158, 46, 0.3)'}
                            stroke={item.type === 'room' ? '#38B2AC' : '#D69E2E'}
                            strokeWidth="1"
                        />
                        <text x={item.x + 5} y={item.y + 15} fontSize="10" fill="white">{item.name}</text>
                         <text x={item.x + 5} y={item.y + 28} fontSize="8" fill="#cbd5e0">
                            {`${(item.width/scale).toFixed(4)}x${(item.length/scale).toFixed(4)}m`}
                        </text>
                    </g>
                ))}
            </svg>
        </div>
    );
};
