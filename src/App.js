import { useState } from "react";
import InputArea from "./components/InputArea";
import TodoList from "./components/TodoList";
import "./App.css"; // CSSファイルを読み込み

function App() {
  // ▼ タスク一覧を管理する state
  //   1つ1つのタスクは { id, text, completed } という形のオブジェクトにする
  const [tasks, setTasks] = useState([]);

  // ▼ タスクを追加する処理
  const handleAddTask = (newTaskText) => {
    // 新しいタスクオブジェクトを作る
    const newTask = {
      id: Date.now(),        // 一意なID（今回は簡単に現在時刻をそのまま使用）
      text: newTaskText,     // タスクの文字
      completed: false,      // 最初は「未完了」
    };

    // 既存の配列に新しいタスクを追加した新配列をセット
    setTasks([...tasks, newTask]);
  };

  // ▼ タスクの「完了/未完了」を切り替える処理
  const handleToggleTask = (id) => {
    const updatedTasks = tasks.map((task) => {
      // 対象のIDのタスクだけ completed を反転させる
      if (task.id === id) {
        return {
          ...task,                      // まず今の task の中身をコピーして
          completed: !task.completed,   // completed だけ true/false を反転
        };
      }
      // それ以外のタスクはそのまま返す
      return task;
    });

    setTasks(updatedTasks);
  };

  // ▼ タスクを削除する処理
  const handleDeleteTask = (id) => {
    // 指定されたID以外のタスクだけ残した新しい配列を作る
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">TODOアプリ</h1>

      {/* タスク追加用のコンポーネント */}
      <InputArea onAddTask={handleAddTask} />

      {/* タスク一覧表示用コンポーネント */}
      <TodoList
        tasks={tasks}
        onToggleTask={handleToggleTask}   // 完了切り替え用の関数を渡す
        onDeleteTask={handleDeleteTask}   // 削除用の関数を渡す
      />
    </div>
  );
}

export default App;
