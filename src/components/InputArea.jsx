// React から useState を使えるようにする
import { useState } from "react";

function InputArea({ onAddTask }) {
  // ▼ 入力中の文字を管理するための state
  // task: 入力欄に今書かれている文字
  // setTask: task を更新する関数
  const [task, setTask] = useState("");

  // ▼ 日本語入力（変換中）かどうかを判定する state
  //   true → 変換中なので Enter を押してもタスク追加しない
  //   false → 変換確定後の Enter はタスク追加する
  const [isComposing, setIsComposing] = useState(false);

  // ▼ 追加ボタンが押されたときの処理
  const handleAddClick = () => {
    // 入力が空文字だった場合は追加しない
    if (task.trim() === "") return;

    // App から渡された関数に「入力中の文字」を渡す
    onAddTask(task);

    // 入力欄を空に戻す
    setTask("");
  };

  return (
    <div className="input-area">
      {/* ▼ 入力欄 */}
      <input
        type="text"
        value={task} // 入力欄に state の値を反映
        onChange={(e) => setTask(e.target.value)} // 入力するたびに task を更新

        // ▼ 日本語入力が“開始”されたとき（例：あ → 変換候補）
        onCompositionStart={() => setIsComposing(true)}

        // ▼ 日本語入力の“変換が確定”したとき（Enterで確定したあと）
        onCompositionEnd={() => setIsComposing(false)}

        // ▼ キーボードのキーが押されたときに実行される
        onKeyDown={(e) => {
          // ▼ IME変換中は Enter を押しても追加させない
          if (isComposing) return;

          // ▼ Enterキーが押されたら追加ボタンと同じ処理を実行
          if (e.key === "Enter") {
            if (task.trim() === "") return; // 空文字対策
            onAddTask(task);                // 親にタスク追加を依頼
            setTask("");                    // 入力欄を空に戻す
          }
        }}

        className="input-text"
        placeholder="タスクを入力…" // ← 入力例
      />

      {/* ▼ 追加ボタン */}
      <button className="add-button" onClick={handleAddClick}>
        追加
      </button>
    </div>
  );
}

export default InputArea;
