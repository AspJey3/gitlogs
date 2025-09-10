import { useEffect, useState } from "react";
import type { GitHubUser } from "../interface/GitHubUserI";
import UsernameComponent from "../components/UserComponent";


export default function PageMain() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [userSearchTerm, setUserSearchTerm] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // 🔹 Petición inicial al montar el componente
  useEffect(() => {
    const fetchDefaultUser = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const res = await fetch(`https://api.github.com/users/AspJey3`, {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TOKEN_GITHUB}`,
          },
        });
        
        if (!res.ok) {
          throw new Error(`Error ${res.status}: ${res.statusText}`);
        }
        
        const data = await res.json();
        setUser(data);

      } catch (error) {
        console.error("Error al traer usuario inicial:", error);
        setError("Error al cargar usuario inicial");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDefaultUser();
  }, []); // solo la primera vez que carga el componente

  // 🔹 Captura el input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserSearchTerm(e.target.value);
    // Limpiar error previo cuando el usuario empiece a escribir
    if (error) setError(null);
  };

  // 🔹 Buscar al presionar el botón
  const handleSearch = async () => {
    if (!userSearchTerm.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(`https://api.github.com/users/${userSearchTerm.trim()}`, {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_TOKEN_GITHUB}`,
        },
      });

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error("Usuario no encontrado");
        }
        throw new Error(`Error ${res.status}: ${res.statusText}`);
      }

      const userData = await res.json();
      setUser(userData);
 
    } catch (error) {
      console.error("Error al buscar usuario:", error);
      setUser(null);
      setError(error instanceof Error ? error.message : "Error al buscar usuario");
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 Manejar búsqueda con Enter
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className='w-full min-h-screen flex flex-col items-center gap-5 bg-black text-white'>
      <div className='w-full flex justify-center gap-2 mt-20'>
        <input
          type="text"
          value={userSearchTerm}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          placeholder="Ingresa un usuario"
          disabled={isLoading}
          className='px-3 py-2 border border-zinc-700 bg-zinc-900 rounded-md text-sm focus:border-zinc-600 focus:ring-4 focus:ring-zinc-800 outline-none disabled:opacity-50'
        />
        <button 
          onClick={handleSearch} 
          disabled={isLoading || !userSearchTerm.trim()}
          className='px-3 py-2 border cursor-pointer border-zinc-700 bg-black rounded-md text-sm focus:border-zinc-600 focus:ring-4 focus:ring-zinc-800 outline-none disabled:opacity-50 disabled:cursor-not-allowed'
        >
          {isLoading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>

      {error && (
        <div className="text-red-400 text-sm">
          {error}
        </div>
      )}

      {isLoading && (
        <div className="text-zinc-400">
          Cargando usuario...
        </div>
      )}

      {!isLoading && !error && user && (
        <UsernameComponent user={user} />
      )}

      {!isLoading && !error && !user && (
        <div className="text-zinc-400">
          No se ha cargado ningún usuario
        </div>
      )}
    </div>
    
  );
}
