import { Navigate } from 'react-router-dom';
import { useFetch } from '../../../hooks/';
import {
  ClassCard,
  CreateClassBtn,
  JoinClassBtn,
} from '../../components';

export const ClassPage = () => {
  const userId = localStorage.getItem('id_usuario');
  const userRole = localStorage.getItem('id_rol');
  const { content, fetchData } = useFetch(
    userId ? `http://localhost:3001/api/users/${userId}/class` : '',
    'GET'
  );
  const { data, isLoading } = content;

  if (!userId) {
    return <Navigate to="/inicio-sesion" replace />;
  }

  return (
    <div className="mt-3">
      {isLoading ? (
        <>Cargando clases...</>
      ) : (
        <>
          <h3>Clases:</h3>
          <div className="mt-3 d-flex justify-content-around flex-wrap">
            {Array.isArray(data) && data.filter((clase) => clase.archivado === 0).map((clase) => (
              <ClassCard
                key={clase.id_clase}
                title={clase.nombre_clase}
                id={clase.id_clase}
                archivado={false}
                reload={fetchData}
              />
            ))}
            {userRole === '3' ? <CreateClassBtn /> : <JoinClassBtn />}
          </div>
          <hr />

          {userRole === '3' && (
            <>
              <h3>Clases archivadas:</h3>
              <div className="mt-3 d-flex justify-content-around flex-wrap">
                {Array.isArray(data) && data.filter((clase) => clase.archivado === 1).map((clase) => (
                  <ClassCard
                    key={clase.id_clase}
                    title={clase.nombre_clase}
                    id={clase.id_clase}
                    archivado
                    reload={fetchData}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};