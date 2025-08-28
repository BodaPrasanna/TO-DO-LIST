import React, { useState } from 'react';

function TodoItem({ todo, toggleComplete, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      editTodo(todo.id, editText);
    }
    setIsEditing(!isEditing);
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        background: '#f9f9f9',
        padding: 10,
        marginBottom: 10,
        textDecoration: todo.completed ? 'line-through' : 'none'
      }}
    >
      {isEditing ? (
        <input
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          style={{ flex: 1, marginRight: 10 }}
        />
      ) : (
        <span onClick={() => toggleComplete(todo.id)} style={{ flex: 1, cursor: 'pointer' }}>
          {todo.text}
        </span>
      )}

      <button onClick={handleEdit}>
        {isEditing ? 'Save' : 'Edit'}
      </button>
      <button onClick={() => deleteTodo(todo.id)} style={{ marginLeft: 10 }}>
        ❌
      </button>
    </div>
  );
}

export default TodoItem;
