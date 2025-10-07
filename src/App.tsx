import React from "react";
import "./App.css";

// 🟢 Import các component của từng Task
import Welcome from "./components/task1/Welcome";
import LoginForm from "./components/task2/LoginForm";
import UserList from "./components/task3/UserList";
import Counter from "./components/task4/Counter";

// 🟠 Import cho TanStack Query
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Tạo client cho React Query
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="App" style={{ textAlign: "center", padding: "40px" }}>
        <h1>📚 React Research Week 1 (06/10 - 11/10)</h1>
        <p>Nguyễn Trung Hòa - Báo cáo tiến độ tuần 1</p>
        <hr />

        {/* Task 1: React + TypeScript */}
        <section style={{ margin: "30px 0" }}>
          <h2>🧩 Task 1 - React TypeScript</h2>
          <Welcome name="Nguyễn Trung Hòa" />
        </section>

        {/* Task 2: React Hook Form */}
        <section style={{ margin: "30px 0" }}>
          <h2>📝 Task 2 - React Hook Form</h2>
          <LoginForm />
        </section>

        {/* Task 3: TanStack Query */}
        <section style={{ margin: "30px 0" }}>
          <h2>🌐 Task 3 - TanStack Query</h2>
          <UserList />
        </section>

        {/* Task 4: Zustand */}
        <section style={{ margin: "30px 0" }}>
          <h2>⚙️ Task 4 - Zustand</h2>
          <Counter />
        </section>
      </div>
    </QueryClientProvider>
  );
}

export default App;
