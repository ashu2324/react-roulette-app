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
            onDelete={deleteTeam}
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
            returnToWheel={returnToWheel}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
