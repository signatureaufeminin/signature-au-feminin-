import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity, CalendarDays, Camera, ChevronRight, HeartPulse, Home,
  LineChart, Plus, Scale, Sparkles, Target, TrendingDown,
  UserRound, UsersRound
} from "lucide-react";

const initialClients = [
  {
    id: 1,
    name: "Nadia B.",
    age: 34,
    height: 165,
    weight: 72,
    startWeight: 76,
    waist: 82,
    hips: 104,
    goal: "Perte de poids douce",
    targetWeight: 66,
    objective: "Se sentir plus tonique et reprendre confiance",
    beforePhoto: "Avant",
    afterPhoto: "Après",
    history: [
      { month: "Janvier", weight: 76, waist: 88, hips: 108, mood: "Départ" },
      { month: "Février", weight: 74, waist: 85, hips: 106, mood: "Régulière" },
      { month: "Mars", weight: 72, waist: 82, hips: 104, mood: "Motivée" },
    ],
  },
  {
    id: 2,
    name: "Sarah M.",
    age: 41,
    height: 160,
    weight: 68,
    startWeight: 70,
    waist: 79,
    hips: 101,
    goal: "Remise en forme",
    targetWeight: 64,
    objective: "Bouger 2 fois par semaine à la maison",
    beforePhoto: "Avant",
    afterPhoto: "Après",
    history: [
      { month: "Janvier", weight: 70, waist: 83, hips: 103, mood: "Départ" },
      { month: "Février", weight: 69, waist: 81, hips: 102, mood: "Stable" },
      { month: "Mars", weight: 68, waist: 79, hips: 101, mood: "En progrès" },
    ],
  },
];

function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function Button({ children, onClick, className = "" }) {
  return <button onClick={onClick} className={`btn ${className}`}>{children}</button>;
}

export default function App() {
  const [clients, setClients] = useState(initialClients);
  const [selectedId, setSelectedId] = useState(initialClients[0].id);
  const profile = clients.find((client) => client.id === selectedId) || clients[0];

  const bmi = useMemo(() => {
    const h = profile.height / 100;
    return h > 0 ? (profile.weight / (h * h)).toFixed(1) : "-";
  }, [profile.height, profile.weight]);

  const progress = useMemo(() => {
    const total = Math.abs(profile.startWeight - profile.targetWeight) || 1;
    const done = Math.max(0, Math.min(100, ((profile.startWeight - profile.weight) / total) * 100));
    return Math.round(done);
  }, [profile.startWeight, profile.weight, profile.targetWeight]);

  const coachStats = useMemo(() => {
    const totalLost = clients.reduce((sum, client) => sum + (client.startWeight - client.weight), 0);
    const averageProgress = Math.round(
      clients.reduce((sum, client) => {
        const total = Math.abs(client.startWeight - client.targetWeight) || 1;
        return sum + Math.max(0, Math.min(100, ((client.startWeight - client.weight) / total) * 100));
      }, 0) / clients.length
    );
    return { totalLost: totalLost.toFixed(1), averageProgress };
  }, [clients]);

  const update = (key, value) => {
    setClients((prev) => prev.map((client) => (client.id === selectedId ? { ...client, [key]: value } : client)));
  };

  const addClient = () => {
    const newClient = {
      id: Date.now(),
      name: "Nouvelle cliente",
      age: 30,
      height: 165,
      weight: 70,
      startWeight: 70,
      waist: 80,
      hips: 100,
      goal: "Nouvel objectif",
      targetWeight: 65,
      objective: "Définir son objectif personnel",
      beforePhoto: "Avant",
      afterPhoto: "Après",
      history: [{ month: "Mois 1", weight: 70, waist: 80, hips: 100, mood: "Départ" }],
    };
    setClients((prev) => [...prev, newClient]);
    setSelectedId(newClient.id);
  };

  const addMonthlyEntry = () => {
    const nextMonth = `Mois ${profile.history.length + 1}`;
    setClients((prev) =>
      prev.map((client) =>
        client.id === selectedId
          ? { ...client, history: [...client.history, { month: nextMonth, weight: client.weight, waist: client.waist, hips: client.hips, mood: "À compléter" }] }
          : client
      )
    );
  };

  const sessions = [
    {
      day: "Jour 1",
      title: "Bas du corps & posture",
      duration: "35 min",
      exercises: ["Échauffement doux 6 min", "Squats chaise 3 x 12", "Fentes arrière 3 x 10", "Pont fessier 3 x 15", "Gainage 3 x 25 sec", "Étirements 5 min"],
    },
    {
      day: "Jour 2",
      title: "Full body féminin",
      duration: "40 min",
      exercises: ["Mobilité 6 min", "Step touch + bras 4 min", "Pompes murales 3 x 12", "Soulevé de sac 3 x 12", "Abdos dead bug 3 x 10", "Respiration & retour au calme"],
    },
  ];

  return (
    <div className="page">
      <div className="container">
        <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="hero">
          <div>
            <div className="pill"><Sparkles size={16} /> Signature au Féminin</div>
            <h1>Espace coach & évolution clientes</h1>
            <p>Suivi personnalisé : plusieurs clientes, poids, IMC, mensurations, photos avant/après, historique mensuel et progression.</p>
          </div>
          <div className="stats-grid">
            <HeaderStat label="Clientes" value={clients.length} />
            <HeaderStat label="Kg perdus" value={`${coachStats.totalLost}`} />
            <HeaderStat label="Progression moy." value={`${coachStats.averageProgress}%`} />
            <HeaderStat label="Séances" value="2/sem" />
          </div>
        </motion.header>

        <div className="layout">
          <Card>
            <div className="section-title">
              <UsersRound className="accent" />
              <h2>Clientes</h2>
              <Button onClick={addClient} className="round"><Plus size={16} /></Button>
            </div>
            <div className="client-list">
              {clients.map((client) => {
                const active = client.id === selectedId;
                return (
                  <button key={client.id} onClick={() => setSelectedId(client.id)} className={`client-btn ${active ? "active" : ""}`}>
                    <span>
                      <strong>{client.name}</strong>
                      <small>{client.goal}</small>
                    </span>
                    <ChevronRight size={18} />
                  </button>
                );
              })}
            </div>
          </Card>

          <main className="main">
            <div className="metrics">
              <Metric icon={<Scale />} label="Poids actuel" value={`${profile.weight} kg`} />
              <Metric icon={<HeartPulse />} label="IMC" value={bmi} />
              <Metric icon={<Target />} label="Objectif" value={`${profile.targetWeight} kg`} />
              <Metric icon={<TrendingDown />} label="Progression" value={`${progress}%`} />
            </div>

            <div className="two-cols">
              <Card>
                <div className="section-title start">
                  <UserRound />
                  <div>
                    <h2>Fiche cliente</h2>
                    <p>Profil, objectif et mesures actuelles.</p>
                  </div>
                </div>
                <Input label="Nom" value={profile.name} onChange={(v) => update("name", v)} />
                <div className="form-grid">
                  <Input label="Âge" type="number" value={profile.age} onChange={(v) => update("age", Number(v))} />
                  <Input label="Taille cm" type="number" value={profile.height} onChange={(v) => update("height", Number(v))} />
                  <Input label="Poids départ" type="number" value={profile.startWeight} onChange={(v) => update("startWeight", Number(v))} />
                  <Input label="Poids actuel" type="number" value={profile.weight} onChange={(v) => update("weight", Number(v))} />
                  <Input label="Poids objectif" type="number" value={profile.targetWeight} onChange={(v) => update("targetWeight", Number(v))} />
                  <Input label="Tour de taille" type="number" value={profile.waist} onChange={(v) => update("waist", Number(v))} />
                  <Input label="Tour de hanches" type="number" value={profile.hips} onChange={(v) => update("hips", Number(v))} />
                  <Input label="Objectif" value={profile.goal} onChange={(v) => update("goal", v)} />
                </div>
                <Input label="Objectif personnel détaillé" value={profile.objective} onChange={(v) => update("objective", v)} />
                <Button className="full">Enregistrer la fiche cliente</Button>
              </Card>

              <div className="stack">
                <Card>
                  <div className="section-title start">
                    <Camera />
                    <div>
                      <h2>Photos avant / après</h2>
                      <p>Emplacements prévus pour importer les photos clientes.</p>
                    </div>
                  </div>
                  <div className="photo-grid">
                    <PhotoBox label={profile.beforePhoto} subtitle="Photo de départ" />
                    <PhotoBox label={profile.afterPhoto} subtitle="Photo d’évolution" />
                  </div>
                </Card>

                <Card className="dark">
                  <div className="section-title start">
                    <LineChart />
                    <div>
                      <h2>Évolution cliente</h2>
                      <p>{profile.name} a perdu {(profile.startWeight - profile.weight).toFixed(1)} kg depuis le début. Objectif actuel : {profile.objective}.</p>
                      <div className="progress"><span style={{ width: `${progress}%` }} /></div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            <div className="two-cols">
              <Card>
                <div className="section-title between">
                  <div className="section-title start no-margin">
                    <Activity />
                    <div>
                      <h2>Historique mensuel</h2>
                      <p>Poids, taille, hanches et ressenti mois par mois.</p>
                    </div>
                  </div>
                  <Button onClick={addMonthlyEntry}>Ajouter un mois</Button>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr><th>Mois</th><th>Poids</th><th>Taille</th><th>Hanches</th><th>Ressenti</th></tr>
                    </thead>
                    <tbody>
                      {profile.history.map((entry) => (
                        <tr key={entry.month}>
                          <td>{entry.month}</td>
                          <td>{entry.weight} kg</td>
                          <td>{entry.waist} cm</td>
                          <td>{entry.hips} cm</td>
                          <td>{entry.mood}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              <Card>
                <div className="section-title start">
                  <CalendarDays />
                  <div>
                    <h2>Planning maison</h2>
                    <p>2 séances par semaine, adaptées aux clientes.</p>
                  </div>
                </div>
                <div className="session-list">
                  {sessions.map((session) => (
                    <motion.div key={session.day} whileHover={{ y: -4 }} className="session">
                      <div className="session-head">
                        <span>{session.day}</span>
                        <small>{session.duration}</small>
                      </div>
                      <h3>{session.title}</h3>
                      <ul>
                        {session.exercises.map((ex) => <li key={ex}>• {ex}</li>)}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </div>

            <Card>
              <div className="section-title start">
                <Home />
                <div>
                  <h2>Espace coach Signature</h2>
                  <p>Vue globale pour gérer les clientes, contrôler leur évolution, ajouter les bilans mensuels, comparer les photos et préparer les prochaines séances maison.</p>
                </div>
              </div>
            </Card>
          </main>
        </div>
      </div>
    </div>
  );
}

function HeaderStat({ label, value }) {
  return <div className="header-stat"><p>{label}</p><strong>{value}</strong></div>;
}

function Metric({ icon, label, value }) {
  return <Card className="metric"><div className="icon-box">{icon}</div><div><p>{label}</p><strong>{value}</strong></div></Card>;
}

function PhotoBox({ label, subtitle }) {
  return (
    <div className="photo-box">
      <Camera />
      <strong>{label}</strong>
      <p>{subtitle}</p>
      <button>Importer</button>
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }) {
  return (
    <label className="input-label">
      <span>{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}