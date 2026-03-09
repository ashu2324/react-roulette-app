import { useState } from "react";
import { Wheel } from "react-custom-roulette";

function WheelSection({ teams, groups, onSelect, resetWheel }) {
  const [spin, setSpin] = useState(false);
  const [index, setIndex] = useState(0);

  const data =
    teams.length > 0
      ? teams.map((team) => ({
          option: team.name,
          ...(team.logo ? { image: { uri: team.logo } } : {}),
        }))
      : [{ option: "" }];

  const startSpin = () => {
    const random = Math.floor(Math.random() * teams.length);
    setIndex(random);
    setSpin(true);

    if (teams.length === 0) return;

    const index = Math.floor(Math.random() * teams.length);

    setIndex(index);
    setSpin(true);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow text-center flex flex-col items-center">
      {/* Wheel */}
      <div className="flex justify-center mb-6 items-center w-[25vw] h-[25vw] max-w-[445px] max-h-[445px] [&_*]:!visible">
        <Wheel
          mustStartSpinning={spin}
          prizeNumber={index}
          data={data}
          fontFamily="Arial"
          textColors={Array(data.length).fill("#000")}
          backgroundColors={["#e5e7eb", "#9ca3af"]}
          radius={190}
          textDistance={60}
          fontSize={16}
          outerBorderWidth={6}
          outerBorderColor="#000"
          radiusLineColor="#000"
          radiusLineWidth={3}
          onStopSpinning={() => {
            setSpin(false);
            if (teams.length) {
              onSelect(teams[index]);
            }
          }}
        />
      </div>

      {/* Message when empty */}
      {!teams.length && (
        <p className="text-gray-500 text-sm mb-4">No hay equipos en la rueda</p>
      )}

      {/* Buttons */}
      <div className="flex gap-4 items-center justify-center">
        <button
          onClick={startSpin}
          disabled={!teams.length || !groups.length}
          className="bg-green-600 hover:bg-green-700 text-white text-[14px] px-6 py-2 rounded-lg transition disabled:bg-gray-400"
        >
          Girar
        </button>

        <button
          onClick={resetWheel}
          className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-2 rounded-lg transition text-[14px]"
        >
          Restablecer rueda
        </button>
      </div>
      {!groups.length && (
        <p className="text-sm text-gray-500 mb-2">
          Primero crea al menos un grupo
        </p>
      )}
    </div>
  );
}

export default WheelSection;
