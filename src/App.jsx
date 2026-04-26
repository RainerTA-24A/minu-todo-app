import { useState, useEffect } from 'react';

function App() {
  // 1. Loome state'i tokeni jaoks. Alguses on see null (tühi).
  const [token, setToken] = useState(null);
  
  // 2. Loome state'i ülesannete jaoks. Alguses on see tühi massiiv [].
  const [tasks, setTasks] = useState([]);

  // 5. Loome state'i uue ülesande trükkimise jaoks
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // 3. Loome state'i username jaoks
  const [username, setUsername] = useState('');
  // 4. Loome state'i passwordi jaoks
  const [password, setPassword] = useState('');

  // Lisame vaate muutmise state'i, et saaks valida sisselogimise ja registreerimise vahel
  const [isLoginView, setIsLoginView] = useState(true);

  // --- API FUNKTSIOONID ---

  async function handleRegister(e) {
    e.preventDefault();
    const response = await fetch("https://demo2.z-bit.ee/users", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        username: username, 
        newPassword: password
      })
    });

    const data = await response.json(); 
    if (response.ok) {
      alert("Kasutaja loodud! Nüüd saad sisse logida.");
      setIsLoginView(true);
    } else {
      alert("Viga: " + (data[0]?.message || "Registreerimine ebaõnnestus"));
    }
  }

  async function handleLogin(e) {
    e.preventDefault(); //Keelab lehel ennast värskendada || kui seda ei ole siis ei oleks sisse saanud
    
    const response = await fetch("https://demo2.z-bit.ee/users/get-token", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();
    if (response.ok) {
      setToken(data.access_token);
    } else {
      alert("Sisselogimine ebaõnnestus!");
    }
  }

  function handleLogout() {
    // Tühjendame kõik andmed, et järgmine kasutaja neid ei näeks
    setToken(null);
    setTasks([]);
    setUsername('');
    setPassword('');
    setNewTaskTitle('');
  }

  // Funktsioon ülesannete uuesti laadimiseks
  async function fetchTasks() {
    if (!token) return;
    const response = await fetch("https://demo2.z-bit.ee/tasks", {
      method: 'GET',
      headers: { "Authorization": "Bearer " + token }
    });
    const data = await response.json(); 
    setTasks(data);
  }

  // useEffect käivitub ainult siis, kui token muutub
  useEffect(() => {
    async function loadTasks() {
      if (!token) return;
      const response = await fetch("https://demo2.z-bit.ee/tasks", {
        method: 'GET',
        headers: { "Authorization": "Bearer " + token }
      });
      const data = await response.json(); 
      setTasks(data);
    }
    
    if (token) {
      loadTasks();
    }
  }, [token]);

  async function addTask(e) {
    e.preventDefault();
    // Ootame, kuni server uue taski salvestab
    await fetch("https://demo2.z-bit.ee/tasks", {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json', 
        "Authorization": "Bearer " + token,
      }, 
      body: JSON.stringify({ title: newTaskTitle })
    });
    
    fetchTasks(); // Küsime värske nimekirja
    setNewTaskTitle(''); // tühjendab sisendvälja
  }

  async function deleteTask(id) {
    await fetch(`https://demo2.z-bit.ee/tasks/${id}`, {
      method: 'DELETE',
      headers: { "Authorization": "Bearer " + token }
    });
    fetchTasks(); // Uuendame nimekirja peale kustutamist
  }

  async function toggleTask(task) {
    // Muudame ülesande staatust (tehtud/tegemata)
    const updatedTask = { 
      ...task, //kopeerib kõik muud taski väljad uude objekti
      marked_as_done: !task.marked_as_done //kui true siis saab sellest false ja vastupidi
    };

    await fetch(`https://demo2.z-bit.ee/tasks/${task.id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        "Authorization": "Bearer " + token 
      },
      body: JSON.stringify(updatedTask)
    });
    fetchTasks(); // Uuendame nimekirja
  }

  // --- KUVAMINE ---

  // KUI tokenit pole, näitame sisselogimise või registreerimise vaadet
  if (!token) {
    return (
      <div style={{ padding: '20px' }}>
        <h1>{isLoginView ? 'Sisselogimine' : 'Registreerimine'}</h1>
        
        <form onSubmit={isLoginView ? handleLogin : handleRegister}>
          <input
            type="text"
            placeholder="Username"
            value={username} // See seob välja state-iga
            onChange={(e) => setUsername(e.target.value)} // See uuendab state-i trükkimise ajal
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">
            {isLoginView ? 'Logi sisse' : 'Loo konto'}
          </button>
        </form>

        <p style={{ marginTop: '20px' }}>
          {isLoginView ? "Pole kontot? " : "Konto juba olemas? "}
          <button onClick={() => setIsLoginView(!isLoginView)}>
            {isLoginView ? 'Registreeri siin' : 'Logi sisse siin'}
          </button>
        </p>
      </div>
    );
  }

  // KUI token on olemas, näitame sisu
  return (
    <div style={{ padding: '20px' }}>
      <h1>Minu Ülesanded</h1>
      <p style={{ fontSize: '12px', color: 'gray' }}>Sinu token: {token}</p>
      <button onClick={handleLogout} style={{ marginBottom: '20px' }}>Logi välja</button>
      
      <form onSubmit={addTask} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Write new task"
          value={newTaskTitle} // Seome inputi mäluga
          onChange={(e) => setNewTaskTitle(e.target.value)} // Uuendame mälu trükkimisel
          required
        />
        <button type="submit">Lisa uus ülesanne</button>
      </form>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.map(task => ( // Map -> "Käi kõik läbi"
          <li key={task.id} style={{ margin: '10px 0', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input 
              type="checkbox" 
              checked={task.marked_as_done} 
              onChange={() => toggleTask(task)} 
            />
            <span style={{ textDecoration: task.marked_as_done ? 'line-through' : 'none' }}>
              {task.title}
            </span>
            <button onClick={() => deleteTask(task.id)} style={{ color: 'red' }}>
              Kustuta
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;