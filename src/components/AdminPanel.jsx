export function AdminPanel({ currentUser }) {
    return (
      <div className="admin-panel">
        <h3 className="admin-panel-title">Админская панель</h3>
        <p className="admin-panel-text">Добро пожаловать, {currentUser?.name || 'Администратор'}!</p>
        <div className="x-files">Здесь находятся секретные данные для администраторов</div>
      </div>
    );
  }