import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 text-center">
      <h1 className="text-4xl font-bold mb-4 text-gray-800">Welcome to TaskFlow</h1>
      <p className="text-lg text-gray-600 mb-6">Your personal task manager. Log in or register to organize your life.</p>
      <div className="space-x-4">
        <Link to="/login" className="bg-blue-500 text-white px-6 py-3 rounded-md text-lg hover:bg-blue-600 transition">Login</Link>
        <Link to="/register" className="bg-green-500 text-white px-6 py-3 rounded-md text-lg hover:bg-green-600 transition">Register</Link>
      </div>
    </div>
  );
};

export default Home;