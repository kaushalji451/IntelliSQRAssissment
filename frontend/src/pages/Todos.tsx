import { useForm } from 'react-hook-form';
import {
  useTodos,
  useCreateTodo,
  useUpdateTodo,
  useDeleteTodo,
  useToggleTodo,
} from '../hooks/useTodos';
import { useAuthStore } from '../store/authStore';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Todos = () => {
  const { data: todos, isLoading } = useTodos();
  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();
  const toggleTodo = useToggleTodo();

  const { register, handleSubmit, reset } = useForm();

  const [editingId, setEditingId] = useState<string | null>(null);

  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  // Form submit handler for both Create & Update
  const onSubmit = (data: any) => {
    if (editingId) {
      updateTodo.mutate({ id: editingId, data });
      setEditingId(null);
    } else {
      createTodo.mutate(data);
    }
    reset({ title: "", description: "" });
  };

  // When user clicks EDIT
  const handleEdit = (todo: any) => {
    setEditingId(todo._id);
    reset({
      title: todo.title,
      description: todo.description,
    });
  };

  // When user clicks LOGOUT
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // When user clicks CANCEL EDIT
  const handleCancelEdit = () => {
    setEditingId(null);
    reset({ title: "", description: "" });
  }

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Todos</h2>

          <div className="flex gap-4">
            <Link
              to="/reset-password"
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-200"
            >
              Reset Password
            </Link>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-200"
            >
              Logout
            </button>
          </div>
        </div>
        {/* Todo Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="mb-6 space-y-4">
          <div>
            <input
              {...register('title', { required: true })}
              placeholder="Title"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <input
              {...register('description')}
              placeholder="Description"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md transition duration-200"
          >
            {editingId ? 'Update Todo' : 'Add Todo'}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="w-full bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-md transition duration-200"
            >
              Cancel Edit
            </button>
          )}
        </form>

        {/* Todos List */}
        <ul className="space-y-3">
          {todos?.map((todo) => (
            <li
              key={todo._id}
              className="flex items-center justify-between bg-gray-100 p-4 rounded-md"
            >
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo.mutate(todo._id)}
                  className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />

                <span
                  className={`text-gray-700 ${todo.completed ? 'line-through text-gray-500' : ''
                    }`}
                >
                  {todo.title} - {todo.description}
                </span>
              </div>

              <div className="flex gap-5">
                <button
                  onClick={() => handleEdit(todo)}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md transition duration-200"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTodo.mutate(todo._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition duration-200"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todos;
