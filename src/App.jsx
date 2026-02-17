import { useState } from "react";
import { AdminPanel } from "./components/AdminPanel";
import { withAuthorization } from "./hoc/withAuthorization";

const AdminPanelWithAuth = withAuthorization(AdminPanel, ['admin']);

function App() {
  const [currentUser, setCurrentUser] = useState({
    name: 'Иван Петров',
    roles: ['user']
  });

  const toggleRole = () => {
    setCurrentUser(prev => ({
      ...prev,
      roles: prev.roles.includes('admin') ? ['user'] : ['admin']
    }));
  };

  return (
    <div className="container">
      <div className="user-info">
        <h3 className="user-info-title">Текущий пользователь:</h3>
        <p className="user-info-text">Имя: {currentUser.name}</p>
        <button className="btn" onClick={toggleRole}>
          Сменить роль (сейчас: {currentUser.roles.join(', ')})
        </button>
      </div>
      <h2 className="container-title">Защищенный раздел:</h2>
      <AdminPanelWithAuth currentUser={currentUser} />
    </div>
  );
}

export default App;