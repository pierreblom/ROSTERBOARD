'use client'

import React, { useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import DraggableAssignment from './DraggableAssignment'

interface Assignment {
  id: number
  employee_id: number
  shift_id: number
  date: string
  status: string
}

interface DragDropProviderProps {
  children: React.ReactNode
  onAssignmentMove?: (assignmentId: number, newEmployeeId: number, newShiftId: number) => void
  assignments: Assignment[]
  employees: Array<{ id: number; name: string; code: string }>
  shifts: Array<{ id: number; name: string; color?: string }>
}

const DragDropProvider: React.FC<DragDropProviderProps> = ({
  children,
  onAssignmentMove,
  assignments,
  employees,
  shifts
}) => {
  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(null)
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    const assignmentId = parseInt(active.id.toString().replace('assignment-', ''))
    const assignment = assignments.find(a => a.id === assignmentId)
    
    if (assignment) {
      setActiveAssignment(assignment)
    }
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    
    if (!over) return
    
    // Handle drag over logic if needed
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    
    setActiveAssignment(null)
    
    if (!over) return
    
    const assignmentId = parseInt(active.id.toString().replace('assignment-', ''))
    const cellId = over.id.toString()
    
    // Parse cell ID to get employee and shift IDs
    const [employeeId, shiftId] = cellId.split('-').map(Number)
    
    if (assignmentId && employeeId && shiftId && onAssignmentMove) {
      onAssignmentMove(assignmentId, employeeId, shiftId)
    }
  }

  const getAssignmentDisplayData = (assignment: Assignment) => {
    const employee = employees.find(e => e.id === assignment.employee_id)
    const shift = shifts.find(s => s.id === assignment.shift_id)
    
    return {
      employeeName: employee?.name || 'Unknown',
      shiftName: shift?.name || 'Unknown',
      shiftColor: shift?.color || '#3b82f6'
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      {children}
      
      <DragOverlay>
        {activeAssignment ? (
          <div style={{ transform: CSS.Transform.toString(activeAssignment.transform) }}>
            <DraggableAssignment
              assignment={activeAssignment}
              {...getAssignmentDisplayData(activeAssignment)}
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}

export default DragDropProvider 