import { useState } from "react";

function TaskForm({addTask} ) {

    const [text, setText] = useState('')

    function handleSubmit(e) {
        e.preventDefault(); 
        
        addTask(text);
        setText('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input 
                className="vvedenie"
                type="text" 
                value={text} 
                onChange={(e) => setText(e.target.value)} 
                placeholder="Введите задачу" 
            />
            <button className="btn" type="submit">Добавить</button>
        </form>
    );
}

export default TaskForm;

