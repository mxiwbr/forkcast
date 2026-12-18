import { useState } from "react";

export default function App() {
    const [page, setPage] = useState("home");

    return (
        <>
            <main className="container py-4">
                <h1 className="h3">Seite: {page}</h1>
            </main>
        </>
    );
}