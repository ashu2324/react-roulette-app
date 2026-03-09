🎯 Ruleta de Equipos (Team Roulette App)

A small React application that simulates a roulette wheel to randomly select sports teams and allows users to organize them into custom groups.

The app ensures fair and interactive team assignment using a spinning roulette wheel.

📸 Preview
Add Teams → Spin Roulette → Assign Team → Organize Groups
🚀 Features
🏆 Team Management

Add teams with:

Team name

Team logo (URL)

Display teams in a responsive list

Update team name/logo

Delete teams

Automatic image fallback for invalid URLs

🎡 Roulette Wheel

Shows all available teams

Smooth spin animation

Random team selection

Selected team disappears from the wheel

Prevents spinning if:

No teams exist

No groups exist

👥 Group Management

Users can:

Create groups

Rename groups

Delete groups

Assign spun teams to groups

Remove teams from groups

Teams removed from groups return to the wheel

🔁 Reset Functionality

Restablecer rueda

Returns all teams to the wheel

Clears teams inside groups

Groups remain intact

🧠 Application Logic
Flow of the Application
Add Teams
   ↓
Create Groups
   ↓
Spin Roulette
   ↓
Random Team Selected
   ↓
Assign Team to Group
Example Scenario
Teams:
t1
t2

Groups:
g1
g2

Spin the wheel:

Selected Team → t2

Assign:

g1 → t2

Spin again:

Selected Team → t1

Assign:

g2 → t1

Result:

g1 → t2
g2 → t1
⚠ Edge Case Handling
Prevent duplicate assignments

A team cannot exist in multiple groups.

Prevent lost teams

The roulette cannot spin until at least one group exists.

Safe image loading

Broken logos fallback to a placeholder image.

🛠 Tech Stack
Technology	Usage
React	UI framework
Vite	Development environment
TailwindCSS	Styling
react-custom-roulette	Wheel animation
JavaScript	Logic
📂 Project Structure
src
│
├── components
│   ├── AddTeam.jsx
│   ├── TeamList.jsx
│   ├── WheelSection.jsx
│   └── Groups.jsx
│
├── App.jsx
├── main.jsx
└── App.css
⚙ Installation
1️⃣ Clone repository
git clone https://github.com/your-username/react-roulette-app.git
2️⃣ Install dependencies
npm install
3️⃣ Run development server
npm run dev

Open:

http://localhost:5173
🧪 Testing Checklist
Test Case	Expected Result
Add teams	Appear in wheel
Spin wheel	Random team selected
Assign team	Added to selected group
Remove team	Returns to wheel
Reset wheel	Groups remain, teams reset
Rename group	Name updates
Delete group	Teams return to wheel
🎨 UI Features

Fully responsive layout

Clean card-based interface

Tailwind styling

Clear Spanish labels

Examples:

Agregar equipo
Girar
Restablecer rueda
Crear grupo
Renombrar
Eliminar grupo
Quitar del grupo
🔒 Data Persistence (Optional)

LocalStorage support can be added to persist:

teams
groups
wheel state
📈 Possible Improvements

Future enhancements:

Drag & drop team assignment

Group capacity limits

Team statistics

Tournament bracket generator

Logo upload instead of URL

Persistent storage

👨‍💻 Author

Ayushi Parmar

Frontend Developer
React • JavaScript • UI Engineering