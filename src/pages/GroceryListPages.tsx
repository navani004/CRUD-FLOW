
import { useNavigate } from '@tanstack/react-router';
import GroceryList from '../components/GroceryList';
import { fetchGroceries, deleteGrocery } from '../api/Groceries';
import type { Grocery } from '../type/index';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const GroceryListPage = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: groceries = [], isLoading, isError } = useQuery<Grocery[]>({
    queryKey: ['groceries'],
    queryFn: fetchGroceries,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteGrocery,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groceries'] });
    },
  });

  const handleEdit = (id: string) => {
    navigate({ to: `/edit/${id}` });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 bg-white shadow rounded">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Grocery List</h1>
        <button
          onClick={() => navigate({ to: '/add' })}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 cursor-pointer"
        >
          + Add Grocery
        </button>
      </div>

      {isLoading && <p className="text-center">Loading groceries...</p>}
      {isError && <p className="text-center text-red-500">Error fetching groceries.</p>}

      {!isLoading && !isError && (
        <GroceryList groceries={groceries} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default GroceryListPage;
