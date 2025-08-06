'use client'

import React from 'react'
import { useDroppable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'

interface DroppableCellProps {
  id: string
  employeeId: number
  shiftId: number
  children?: React.ReactNode
  className?: string
  onDrop?: (assignmentId: number, newEmployeeId: number, newShiftId: number) => void
  isOverlay?: boolean
}

const DroppableCell: React.FC<DroppableCellProps> = ({
  id,
  employeeId,
  shiftId,
  children,
  className = '',
  onDrop,
  isOverlay = false
}) => {
  const { setNodeRef, isOver, active } = useDroppable({
    id,
    data: {
      employeeId,
      shiftId,
      type: 'cell'
    }
  })

  const isDragOver = isOver && active?.data.current?.type === 'assignment'
  const isCurrentAssignment = active?.data.current?.assignment?.employee_id === employeeId && 
                             active?.data.current?.assignment?.shift_id === shiftId

  const style = {
    transform: CSS.Transform.toString(active?.transform),
  }

  return (
    <div
      ref={setNodeRef}
      style={isOverlay ? style : undefined}
      className={`
        relative min-h-[60px] p-2 border-2 border-dashed border-gray-200
        rounded-lg transition-all duration-200
        ${isDragOver && !isCurrentAssignment 
          ? 'border-blue-400 bg-blue-50 scale-105' 
          : 'border-gray-200 bg-gray-50'
        }
        ${isCurrentAssignment ? 'border-green-400 bg-green-50' : ''}
        ${className}
      `}
    >
      {children}
      
      {/* Drop indicator */}
      {isDragOver && !isCurrentAssignment && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-blue-500 text-white px-2 py-1 rounded text-xs font-medium">
            Drop here
          </div>
        </div>
      )}
      
      {/* Current assignment indicator */}
      {isCurrentAssignment && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
            Current
          </div>
        </div>
      )}
    </div>
  )
}

export default DroppableCell 