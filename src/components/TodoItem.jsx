function TodoItem({ task, onToggle, onDelete }) {
    return (
      // ▼ 完了している場合は task-completed クラスを追加
      <li className={`task-item ${task.completed ? "task-completed" : ""}`}>
        {/* ▼ チェックボックスとタスク文字をまとめて label で囲む */}
        <label>
          {/* 完了状態と同期したチェックボックス */}
          <input
            type="checkbox"
            checked={task.completed}               // completed が trueならチェック状態
            onChange={() => onToggle(task.id)}     // チェック切替で onToggle を呼ぶ
          />
          {/* タスクのテキスト部分。CSSで装飾しやすいようにクラスをつける */}
          <span className="task-text">{task.text}</span>
        </label>
  
        {/* ▼ 削除ボタン */}
        <button
          className="delete-button"
          onClick={() => onDelete(task.id)}        // IDを渡して削除を依頼
        >
          削除
        </button>
      </li>
    );
  }
  
  export default TodoItem;
  