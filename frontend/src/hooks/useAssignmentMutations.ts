import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { rosterboardAPI } from '@/services/rosterboardAPI';
import { addAssignment, updateAssignment, removeAssignment } from '@/store/rosterboardSlice';
import { Assignment } from '@/types';

export const useCreateAssignment = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (assignment: Omit<Assignment, 'id'>) => 
      rosterboardAPI.createAssignment(assignment),
    onSuccess: (newAssignment) => {
      dispatch(addAssignment(newAssignment));
      queryClient.invalidateQueries({ queryKey: ['rosterboard-data'] });
    },
  });
};

export const useUpdateAssignment = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (assignment: Assignment) => 
      rosterboardAPI.updateAssignment(assignment),
    onSuccess: (updatedAssignment) => {
      dispatch(updateAssignment(updatedAssignment));
      queryClient.invalidateQueries({ queryKey: ['rosterboard-data'] });
    },
  });
};

export const useDeleteAssignment = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (assignmentId: number) => 
      rosterboardAPI.deleteAssignment(assignmentId),
    onSuccess: (_, assignmentId) => {
      dispatch(removeAssignment(assignmentId));
      queryClient.invalidateQueries({ queryKey: ['rosterboard-data'] });
    },
  });
}; 