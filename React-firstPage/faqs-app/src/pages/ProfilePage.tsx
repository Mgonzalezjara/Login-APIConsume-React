import { useAuth } from '../context/authContext';

export default function ProfilePage() {
  const { userData } = useAuth();

  if (!userData || !userData.paciente) {
    return <p className="p-4 text-red-500">No hay datos de paciente disponibles.</p>;
  }

  const paciente = userData.paciente;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Perfil del Paciente</h2>
      <div className="bg-white shadow-md rounded-lg p-4">
        <p><strong>Nombres:</strong> {paciente.nombres}</p>
        <p><strong>Apellidos:</strong> {paciente.apellidos}</p>
        <p><strong>Género:</strong> {paciente.genero}</p>
        <p><strong>Fecha de nacimiento:</strong> {paciente.fecha_nacimiento}</p>
        <p><strong>Identificador:</strong> {paciente.identificador}</p>
        <p><strong>Dirección:</strong> {paciente.direccion}</p>
        <p><strong>Observaciones:</strong> {paciente.observaciones || 'Sin observaciones'}</p>
        
        {paciente.foto_perfil && (
          <div className="mt-4">
            <strong>Foto de perfil:</strong><br />
            <img 
              src={paciente.foto_perfil.url} 
              alt={paciente.foto_perfil.alternativeText || 'Foto de perfil'}
              className="w-32 h-32 rounded-full mt-2"
            />
          </div>
        )}
      </div>
    </div>
  );
}
