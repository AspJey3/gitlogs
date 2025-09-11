import { useNavigate, useLocation, useParams } from "react-router-dom";

export default function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();

  const getBackPath = () => {
    const currentPath = location.pathname;
    
    if (params.owner && params.repo && currentPath.includes(`/${params.owner}/${params.repo}`)) {
      return `/repositorio/${params.owner}`;
    }
    
    if (params.username && currentPath.includes(`/repositorio/${params.username}`) && !params.repo) {
      return '/';
    }
    
    return '/';
  };

  const getButtonText = () => {
    
    if (params.owner && params.repo) {
      return `Volver a repositorios de ${params.owner}`;
    }
    
    if (params.username) {
      return 'Volver al inicio';
    }
    
    return 'Volver';
  };

  const handleGoBack = () => {
    const backPath = getBackPath();
    navigate(backPath);
  };

  if (location.pathname === '/') {
    return null;
  }

  return (
    <button
      onClick={handleGoBack}
      className="bg-black cursor-pointer text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors"
      title={getBackPath()}
    >
      {getButtonText()}
    </button>
  );
}