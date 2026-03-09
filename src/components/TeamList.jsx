import { useState } from "react";

function TeamList({ teams, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editLogo, setEditLogo] = useState("");

  const startEdit = (team) => {
    setEditingId(team.id);
    setEditName(team.name);
    setEditLogo(team.logo);
  };

  const saveEdit = () => {
    if (!editName.trim()) return;

    onUpdate({
      id: editingId,
      name: editName,
      logo: editLogo,
    });

    setEditingId(null);
    setEditName("");
    setEditLogo("");
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="font-semibold mb-4">Equipos</h2>

      <div className="grid grid-cols-2 gap-3 items-start">
        {teams.map((team) => (
          <div
            key={team.id}
            className="flex items-center justify-between gap-2 border rounded p-2 relative"
          >
            {editingId === team.id ? (
              <div className="flex flex-col gap-1 w-full">
                <input
                  className="border rounded px-1 text-sm"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />

                <input
                  className="border rounded px-1 text-sm"
                  value={editLogo}
                  onChange={(e) => setEditLogo(e.target.value)}
                />

                <button
                  onClick={saveEdit}
                  className="text-xs bg-blue-600 text-white rounded px-2 py-1"
                >
                  Guardar
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <img
                    src={team.logo}
                    alt={team.name}
                    className="w-8 h-8 object-contain rounded"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/32";
                    }}
                  />

                  <span
                    className="text-sm cursor-pointer"
                    onClick={() => startEdit(team)}
                  >
                    {team.name}
                  </span>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => onDelete(team.id)}
                  className="text-red-500 text-xs font-bold"
                >
                  ✕
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeamList;
