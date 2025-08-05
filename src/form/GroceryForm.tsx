
import React, { useState, useEffect } from 'react';
import type { Grocery } from '../type';

type Props = {
  initialValues?: Grocery;
  onSubmit: (data: Grocery | Omit<Grocery, 'id'>) => void;
  isEditing?: boolean;
};

const GroceryForm: React.FC<Props> = ({ initialValues, onSubmit, isEditing }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState<number>(1);
  const [category, setCategory] = useState('');

  useEffect(() => {
    if (initialValues) {
      setName(initialValues.name);
      setQuantity(initialValues.quantity);
      setCategory(initialValues.category);
    }
  }, [initialValues]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

  
  const newData = initialValues?.id
  ? { id: initialValues.id, name, quantity, category }
  : { name, quantity, category }; 



    onSubmit(newData);
    setName('');
    setQuantity(1);
    setCategory('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-md max-w-md mx-auto">
      <div className="mb-4">
        <label className="block font-semibold">Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold">Quantity:</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-full border p-2"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold">Category:</label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border p-2"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {isEditing ? 'Update Grocery' : 'Add Grocery'}
      </button>
    </form>
  );
};

export default GroceryForm;
