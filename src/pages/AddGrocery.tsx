import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import GroceryForm from '../form/GroceryForm';
import { addGrocery } from '../api/Groceries';

const AddGrocery = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: addGrocery,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groceries'] });
      navigate({ to: '/' });
    },
  });

  return (
    <div>
      <GroceryForm
        onSubmit={(data) => mutation.mutate(data)}
        isEditing={false}
      />

    </div>
  );
};

export default AddGrocery;



