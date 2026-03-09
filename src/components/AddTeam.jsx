import { useState } from "react";

function AddTeam({ addTeam }) {
  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    logo: "",
  });

  const validate = () => {
    let newErrors = { name: "", logo: "" };
    let valid = true;

    if (!name.trim()) {
      newErrors.name = "El nombre del equipo es obligatorio";
      valid = false;
    }

    if (!logo.trim()) {
      newErrors.logo = "El logo es obligatorio";
      valid = false;
    } else {
      try {
        new URL(logo);
      } catch {
        newErrors.logo = "URL del logo no válida";
        valid = false;
      }
    }

    setErrors(newErrors);
    return valid;
  };

  const submit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const img = new Image();
    img.src = logo;

    img.onload = () => {
      addTeam({
        id: Date.now(),
        name,
        logo,
      });
      setName("");
      setLogo("");
    };

    img.onerror = () => {
      alert("URL de imagen no válida");
    };
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="font-semibold mb-4">Agregar equipo</h2>

      <form onSubmit={submit} className="space-y-3">
        <div>
          <input
            placeholder="Nombre del equipo"
            className="w-full border rounded p-2"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors({ ...errors, name: "" });
            }}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        <div>
          <input
            placeholder="URL del logo"
            className="w-full border rounded p-2"
            value={logo}
            onChange={(e) => {
              setLogo(e.target.value);
              setErrors({ ...errors, logo: "" });
            }}
          />
          {errors.logo && <p className="text-red-500 text-sm">{errors.logo}</p>}
        </div>

        {logo && (
          <img src={logo} alt="preview" className="w-12 h-12 object-contain" />
        )}

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Agregar equipo
        </button>
      </form>
    </div>
  );
}

export default AddTeam;
