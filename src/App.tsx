import React, { useState, useEffect } from "react";
import superHeros from "./SuperHeros.json";

function App() {
    const nom = "Toto";
    const [compteur, setCompteur] = useState(0);
    const [recherche, setRecherche] = useState("");

    useEffect(() => {
        document.title = `Compteur : ${compteur}`;
    }, [compteur]);

    // Filtrage des super-héros selon la recherche
    const herosFiltres = superHeros.filter((hero) =>
        hero.name.toLowerCase().includes(recherche.toLowerCase())
    );

    return (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
            <h1>Bonjour {nom}, je découvre React !</h1>

            <div style={{ marginTop: "20px" }}>
                <h2>Compteur : {compteur}</h2>
                <button onClick={() => setCompteur(compteur + 1)}>+</button>
                <button onClick={() => setCompteur(0)} style={{ marginLeft: "10px" }}>
                    Réinitialiser
                </button>
            </div>

            <div style={{ marginTop: "30px" }}>
                <h2>Il y a {superHeros.length} super-héros dans la base.</h2>

                <input
                    type="text"
                    placeholder="Rechercher un héros..."
                    value={recherche}
                    onChange={(e) => setRecherche(e.target.value)}
                    style={{ marginBottom: "15px", padding: "5px" }}
                />

                <ul style={{ listStyle: "none", padding: 0 }}>
                    {herosFiltres.map((hero) => (
                        <li key={hero.id}>{hero.name}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default App;
