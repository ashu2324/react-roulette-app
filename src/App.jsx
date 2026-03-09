import { useState, useEffect } from "react";
import { saveToStorage, loadFromStorage } from "./utils/storage";

import AddTeam from "./components/AddTeam";
import TeamList from "./components/TeamList";
import WheelSection from "./components/Wheel";
import Groups from "./components/Group";

import "./App.css";

function App() {
  const stored = loadFromStorage("roulette-data");

  const [teams, setTeams] = useState(stored?.teams || []);
  const [wheelTeams, setWheelTeams] = useState(stored?.wheelTeams || []);
  const [groups, setGroups] = useState(stored?.groups || []);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [deleteTeamId, setDeleteTeamId] = useState(null);

  useEffect(() => {
    saveToStorage("roulette-data", { teams, wheelTeams, groups });
  }, [teams, wheelTeams, groups]);

  const addTeam = (team) => {
    setTeams([...teams, team]);
    setWheelTeams([...wheelTeams, team]);
  };

  const deleteTeam = (id) => {
    setTeams(teams.filter((t) => t.id !== id));
    setWheelTeams(wheelTeams.filter((t) => t.id !== id));

    setGroups(
      groups.map((g) => ({
        ...g,
        teams: g.teams.filter((t) => t.id !== id),
      })),
    );
  };

  const updateTeam = (updated) => {
    setTeams(
      teams.map((t) => (t.id === updated.id ? { ...t, ...updated } : t)),
    );

    setWheelTeams(
      wheelTeams.map((t) => (t.id === updated.id ? { ...t, ...updated } : t)),
    );
  };

  const removeFromWheel = (team) => {
    setWheelTeams(wheelTeams.filter((t) => t.id !== team.id));
    setSelectedTeam(team);
  };

  const returnToWheel = (team) => {
    setWheelTeams([...wheelTeams, team]);
  };

  const resetWheel = () => {
    setWheelTeams(teams);
    setGroups(
      groups.map((g) => ({
        ...g,
        teams: [],
      })),
    );
  };

  return (
    <div className="min-h-screen p-3 md:p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        🎯 Ruleta de Equipos
      </h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* LEFT PANEL */}
        <div className="space-y-6">
          <AddTeam addTeam={addTeam} />

          <TeamList
            teams={wheelTeams}
            onDelete={(id) => setDeleteTeamId(id)}
            onUpdate={updateTeam}
          />
        </div>

        {/* WHEEL CENTER */}
        <WheelSection
          teams={wheelTeams}
          groups={groups}
          onSelect={removeFromWheel}
          resetWheel={resetWheel}
        />

        {/* RIGHT PANEL */}
        <div>
          <Groups
            groups={groups}
            setGroups={setGroups}
            selectedTeam={selectedTeam}
            setSelectedTeam={setSelectedTeam}
            returnToWheel={returnToWheel}
          />
        </div>
      </div>

      {deleteTeamId && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded-lg shadow w-80">
            <h3 className="font-semibold mb-3">Eliminar equipo</h3>

            <p className="text-sm text-gray-600 mb-4">
              ¿Seguro que quieres eliminar este equipo?
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteTeamId(null)}
                className="px-3 py-1 border rounded"
              >
                Cancelar
              </button>

              <button
                onClick={() => {
                  deleteTeam(deleteTeamId);
                  setDeleteTeamId(null);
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

export default App;
