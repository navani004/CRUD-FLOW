import { useParams, useNavigate } from '@tanstack/react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import GroceryForm from '../form/GroceryForm';
import { fetchGroceryById, updateGrocery } from '../api/Groceries';
import type { Grocery } from '../type/index';

const EditGrocery = () => {
    const { id } = useParams({ strict: false });
    const groceryId = id;
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data: grocery, isLoading } = useQuery({
        queryKey: ['grocery', groceryId],
        queryFn: () => fetchGroceryById(groceryId),
    });

    const mutation = useMutation<Grocery, Error, Grocery>({
        mutationFn: (grocery: Grocery) => updateGrocery(grocery.id, grocery),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['groceries'] });
            navigate({ to: '/' });
        },
    });



    if (isLoading || !grocery) return <p>Loading...</p>;

    return (
        <div>
            <GroceryForm
                initialValues={grocery}
                onSubmit={(data) => mutation.mutate({ id, ...data })}
                isEditing={true}
            />

        </div>
    );
};

export default EditGrocery;


