import TodoItem from "./TodoItem";

function TodoList({ tasks, onToggleTask, onDeleteTask }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}              // IDを key に使う
          task={task}                // { id, text, completed } のオブジェクト
          onToggle={onToggleTask}    // 完了/未完了を切り替える関数
          onDelete={onDeleteTask}    // 削除用の関数
        />
      ))}
    </ul>
  );
}

export default TodoList;
