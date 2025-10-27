import { GameItem } from '@/types/game';
import { GameTile } from './GameTile';
import { cn } from '@/lib/utils';
import { useState, useCallback } from 'react';

interface GameBoardProps {
  board: (GameItem | null)[][];
  selectedTile: { row: number; col: number } | null;
  dragOverTile: { row: number; col: number } | null;
  onTileClick: (row: number, col: number) => void;
  onTileDragStart: (row: number, col: number) => void;
  onTileDragOver: (row: number, col: number) => void;
  onTileDrop: (row: number, col: number) => void;
}

export const GameBoard = ({
  board,
  selectedTile,
  dragOverTile,
  onTileClick,
  onTileDragStart,
  onTileDragOver,
  onTileDrop
}: GameBoardProps) => {
  const [touchData, setTouchData] = useState<{
    startTile: { row: number; col: number } | null;
    isDragging: boolean;
    dragStartTime: number;
  }>({
    startTile: null,
    isDragging: false,
    dragStartTime: 0
  });

  const handleTouchStart = useCallback((e: React.TouchEvent, row: number, col: number) => {
    // Only prevent default if there's an item to drag
    if (board[row][col]) {
      e.preventDefault();
    }
    
    setTouchData({
      startTile: { row, col },
      isDragging: true,
      dragStartTime: Date.now()
    });
    onTileDragStart(row, col);
  }, [onTileDragStart, board]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!touchData.isDragging || !touchData.startTile) return;
    
    // Only prevent default after we're sure we're dragging
    if (Date.now() - touchData.dragStartTime > 100) {
      e.preventDefault();
    }
    
    const touch = e.touches[0];
    if (!touch) return;
    
    const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
    if (!elementBelow) return;
    
    // Look for tile container with more specific search
    const tileContainer = elementBelow.closest('[data-row][data-col]');
    
    if (tileContainer) {
      const tileRow = parseInt(tileContainer.getAttribute('data-row') || '0');
      const tileCol = parseInt(tileContainer.getAttribute('data-col') || '0');
      
      // Only call dragOver if we've moved to a different tile
      if (tileRow !== touchData.startTile.row || tileCol !== touchData.startTile.col) {
        onTileDragOver(tileRow, tileCol);
      }
    }
  }, [touchData, onTileDragOver]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!touchData.isDragging || !touchData.startTile) {
      setTouchData({ startTile: null, isDragging: false, dragStartTime: 0 });
      return;
    }
    
    const touch = e.changedTouches[0];
    if (!touch) {
      setTouchData({ startTile: null, isDragging: false, dragStartTime: 0 });
      return;
    }
    
    // Short touch = click, long touch = drag
    const touchDuration = Date.now() - touchData.dragStartTime;
    if (touchDuration < 200) {
      // Treat as click
      onTileClick(touchData.startTile.row, touchData.startTile.col);
      setTouchData({ startTile: null, isDragging: false, dragStartTime: 0 });
      return;
    }
    
    const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
    const tileContainer = elementBelow?.closest('[data-row][data-col]');
    
    if (tileContainer) {
      const endRow = parseInt(tileContainer.getAttribute('data-row') || '0');
      const endCol = parseInt(tileContainer.getAttribute('data-col') || '0');
      
      // Only drop if we're on a different tile
      if (touchData.startTile.row !== endRow || touchData.startTile.col !== endCol) {
        onTileDrop(endRow, endCol);
      }
    }
    
    setTouchData({ startTile: null, isDragging: false, dragStartTime: 0 });
  }, [touchData, onTileDrop, onTileClick]);

  return (
    <div 
      className="game-board p-2.5 rounded-2xl max-w-sm mx-auto"
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{ touchAction: 'none' }}
    >
      <div className="grid grid-cols-7 gap-2">
        {board.map((row, rowIndex) =>
          row.map((item, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              data-row={rowIndex}
              data-col={colIndex}
              className={cn(
                "touch-manipulation transition-transform duration-150",
                touchData.isDragging && 
                touchData.startTile?.row === rowIndex && 
                touchData.startTile?.col === colIndex && 
                "scale-110 z-20 opacity-80"
              )}
            >
              <GameTile
                item={item}
                isSelected={
                  selectedTile?.row === rowIndex && selectedTile?.col === colIndex
                }
                isDragOver={
                  dragOverTile?.row === rowIndex && dragOverTile?.col === colIndex
                }
                onTileClick={() => onTileClick(rowIndex, colIndex)}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', `${rowIndex},${colIndex}`);
                  onTileDragStart(rowIndex, colIndex);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  onTileDragOver(rowIndex, colIndex);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  onTileDrop(rowIndex, colIndex);
                }}
                onTouchStart={(e) => handleTouchStart(e, rowIndex, colIndex)}
                onTouchMove={() => {}} // Handled at board level
                onTouchEnd={() => {}} // Handled at board level
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};