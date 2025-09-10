import { useNavigate } from "react-router-dom";

export default function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/')}
      className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
    >
      Volver
    </button>
  );
}
