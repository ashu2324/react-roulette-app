import { useState } from "react";

function Groups({
  groups,
  setGroups,
  selectedTeam,
  setSelectedTeam,
  returnToWheel,
}) {
  const [name, setName] = useState("");
  const [errors, setErrors] = useState("");

  const [editingGroup, setEditingGroup] = useState(null);
  const [editName, setEditName] = useState("");
  const [deleteGroupId, setDeleteGroupId] = useState(null);

  const validate = () => {
    let valid = true;

    if (!name.trim()) {
      setErrors("El nombre del equipo es obligatorio");
      valid = false;
    }

    return valid;
  };

  const createGroup = () => {
    if (!validate()) return;

    const newGroup = {
      id: Date.now(),
      name,
      teams: [],
    };

    setGroups([...groups, newGroup]);
    setName("");
  };

  const renameGroup = (group) => {
    setEditingGroup(group.id);
    setEditName(group.name);
  };

  const updateGroupName = () => {
    if (!editName.trim()) return;

    setGroups(
      groups.map((g) => (g.id === editingGroup ? { ...g, name: editName } : g))
    );

    setEditingGroup(null);
    setEditName("");
  };

  const deleteGroup = (id) => {
    const group = groups.find((g) => g.id === id);

    if (group) {
      group.teams.forEach(returnToWheel);
    }

    setGroups(groups.filter((g) => g.id !== id));
  };

  const addTeamToGroup = (id) => {
    if (!selectedTeam) return;

    const alreadyAssigned = groups.some((g) =>
      g.teams.some((t) => t.id === selectedTeam.id)
    );

    if (alreadyAssigned) return;

    setGroups(
      groups.map((g) =>
        g.id === id ? { ...g, teams: [...g.teams, selectedTeam] } : g
      )
    );

    setSelectedTeam(null);
  };

  const removeTeam = (groupId, team) => {
    setGroups(
      groups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              teams: g.teams.filter((t) => t.id !== team.id),
            }
          : g
      )
    );

    returnToWheel(team);
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="font-semibold mb-4">Grupos</h2>

      <div className="flex gap-2 mb-4">
        <>
          <input
            className="border rounded p-2 flex-1"
            placeholder="Nombre grupo"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors("");
            }}
          />
          {errors && <p className="text-red-500 text-sm">{errors}</p>}
        </>

        <button
          onClick={createGroup}
          className="bg-purple-600 text-white px-0 md:px-3 rounded py-2"
        >
          Crear grupo
        </button>
      </div>

      {groups.map((group) => (
        <div key={group.id} className="border rounded p-3 mb-3">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-medium">{group.name}</h3>

            <div className="flex gap-2">
              <button
                onClick={() => renameGroup(group)}
                className="text-blue-600 text-sm"
              >
                Renombrar
              </button>

              <button
                onClick={() => setDeleteGroupId(group.id)}
                className="text-red-600 text-sm"
              >
                Eliminar
              </button>
            </div>
          </div>

          {selectedTeam && (
            <button
              className="bg-green-500 text-white text-sm px-2 py-1 rounded mb-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
              disabled={groups.some((g) =>
                g.teams.some((t) => t.id === selectedTeam?.id)
              )}
              onClick={() => addTeamToGroup(group.id)}
            >
              Asignar equipo
            </button>
          )}

          {group.teams.map((team) => (
            <div key={team.id} className="flex items-center gap-2">
              <img src={team.logo} width="25" />

              {team.name}

              <button
                onClick={() => removeTeam(group.id, team)}
                className="text-red-500 text-xs"
              >
                Quitar del grupo
              </button>
            </div>
          ))}
        </div>
      ))}

      {/* Rename Modal */}
      {editingGroup && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded-lg shadow w-80">
            <h3 className="font-semibold mb-3">Renombrar grupo</h3>

            <input
              className="border rounded p-2 w-full mb-4"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditingGroup(null)}
                className="px-3 py-1 border rounded"
              >
                Cancelar
              </button>

              <button
                onClick={updateGroupName}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                Actualizar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Group Confirmation */}
      {deleteGroupId && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded-lg shadow w-80">
            <h3 className="font-semibold mb-3">Eliminar grupo</h3>

            <p className="text-sm text-gray-600 mb-4">
              ¿Seguro que quieres eliminar este grupo?
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteGroupId(null)}
                className="px-3 py-1 border rounded"
              >
                Cancelar
              </button>

              <button
                onClick={() => {
                  deleteGroup(deleteGroupId);
                  setDeleteGroupId(null);
                }}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Groups;