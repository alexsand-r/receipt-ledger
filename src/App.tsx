// import { useState } from 'react'

function App() {
  return (
    <div className="min-h-dvh bg-screen-bg text-text-primary p-2 flex flex-col">
      <div className="flex-1 max-w-135 w-full mx-auto p-3 flex flex-col border-2 border-bs-gray-200 rounded-lg">
        <header> Шапка</header>

        <main className="flex-1">hello app</main>

        <footer> Футер завжди знизу картки</footer>
      </div>
    </div>
  );
}

export default App;
