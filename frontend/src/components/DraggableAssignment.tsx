'use client'

import React from 'react'
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'

interface Assignment {
  id: number
  employee_id: number
  shift_id: number
  date: string
  status: string
}

interface DraggableAssignmentProps {
  assignment: Assignment
  employeeName: string
  shiftName: string
  shiftColor?: string
  onDrop?: (assignmentId: number, newEmployeeId: number, newShiftId: number) => void
}

const DraggableAssignment: React.FC<DraggableAssignmentProps> = ({
  assignment,
  employeeName,
  shiftName,
  shiftColor = '#3b82f6',
  onDrop
}) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `assignment-${assignment.id}`,
    data: {
      assignment,
      type: 'assignment'
    }
  })

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
    backgroundColor: shiftColor,
    border: `2px solid ${shiftColor}`,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        relative p-2 rounded-lg text-white text-sm font-medium cursor-grab
        shadow-md hover:shadow-lg transition-all duration-200
        ${isDragging ? 'z-50' : 'z-10'}
        hover:scale-105 active:cursor-grabbing
      `}
      title={`${employeeName} - ${shiftName}`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="font-semibold text-xs truncate w-full">
          {employeeName}
        </div>
        <div className="text-xs opacity-90 truncate w-full">
          {shiftName}
        </div>
        {assignment.status !== 'assigned' && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white"></div>
        )}
      </div>
      
      {/* Drag handle indicator */}
      <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
        <div className="w-4 h-1 bg-white bg-opacity-30 rounded"></div>
      </div>
    </div>
  )
}

export default DraggableAssignment 