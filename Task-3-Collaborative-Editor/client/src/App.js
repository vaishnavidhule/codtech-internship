import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");


function App() {
    const [text, setText] = useState("");

    useEffect(() => {
        socket.on("document", (data) => {
            setText(data);
        });
    }, []);

    const handleChange = (e) => {
        setText(e.target.value);
        socket.emit("edit", e.target.value);
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Real-Time Collaborative Editor</h2>
            <textarea
                value={text}
                onChange={handleChange}
                rows="15"
                cols="80"
            />
        </div>
    );
}

export default App;

