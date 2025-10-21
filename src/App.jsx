
import React, { useState } from "react";

const PALETTE = {
  bg: "bg-pink-50",
  card: "bg-pink-100/70",
  accent: "text-pink-600",
  soft: "text-pink-400",
};

const initialRoutines = [
  { id: 1, title: "Hidratar o rosto", done: false, reward: 5 },
  { id: 2, title: "Alongamento 10 min", done: false, reward: 8 },
  { id: 3, title: "Planejar o dia", done: false, reward: 4 },
];

const shopItems = [
  { id: "dress-rosa", name: "Vestido Rosé", price: 30, type: "roupa" },
  { id: "hair-cachos", name: "Cachos Elegantes", price: 25, type: "cabelo" },
  { id: "make-glow", name: "Make Glow", price: 20, type: "maquiagem" },
  { id: "vip-luxo", name: "Coleção Luxo Premium", price: 100, type: "premium" },
];

export default function App() {
  const [coins, setCoins] = useState(50);
  const [routines, setRoutines] = useState(initialRoutines);
  const [tab, setTab] = useState("home");
  const [avatar, setAvatar] = useState({ roupa: null, cabelo: null, make: null });
  const [shop, setShop] = useState(shopItems);
  const [musicOn, setMusicOn] = useState(false);
  const [userName, setUserName] = useState("");
  const [isEditingName, setIsEditingName] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  function toggleRoutine(id) {
    setRoutines((prev) =>
      prev.map((r) => {
        if (r.id === id && !r.done) {
          setCoins((c) => c + r.reward);
          return { ...r, done: true };
        }
        return r;
      })
    );
  }

  function buyItem(itemId) {
    const item = shop.find((s) => s.id === itemId);
    if (!item) return;
    if (coins < item.price) return alert("Moedas insuficientes");
    if (item.type === "premium" && !isPremium) {
      return alert("Este item é exclusivo para membros premium.");
    }
    setCoins((c) => c - item.price);
    setAvatar((a) => ({ ...a, [item.type === "roupa" ? "roupa" : item.type]: itemId }));
    alert(`${item.name} adquirido!`);
  }

  function upgradeToPremium() {
    setIsPremium(true);
    alert("Parabéns! Agora você é um membro Premium e desbloqueou recursos exclusivos.");
  }

  return (
    <div className={`min-h-screen p-6 ${PALETTE.bg} text-pink-800 font-sans`}>
      <header className="max-w-4xl mx-auto flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-extrabold">Agenda Glam</h1>
          <p className="text-sm text-pink-500">Autocuidado, estilo e metas diárias.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-2xl border border-pink-200 shadow-sm bg-white">
            <svg className="w-6 h-6 text-pink-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 21s-6-4.35-9-7.5C0 10 3 4 7.5 4 10 4 12 6 12 6s2-2 4.5-2C21 4 24 10 21 13.5 18 16.65 12 21 12 21z" fill="#F472B6"/>
            </svg>
            <div className="text-sm font-medium">{coins}</div>
          </div>
          <button onClick={() => setMusicOn((m) => !m)} className="px-3 py-1 rounded-lg border bg-pink-50">
            {musicOn ? "Parar música" : "Tocar música"}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-2">
          <nav className="flex gap-3 mb-4">
            <TabButton active={tab === "home"} onClick={() => setTab("home")} label="Home" />
            <TabButton active={tab === "rotinas"} onClick={() => setTab("rotinas")} label="Rotinas" />
            <TabButton active={tab === "jogos"} onClick={() => setTab("jogos")} label="Jogos" />
            <TabButton active={tab === "loja"} onClick={() => setTab("loja")} label="Loja" />
            <TabButton active={tab === "avatar"} onClick={() => setTab("avatar")} label="Avatar" />
          </nav>

          <div className="p-5 rounded-2xl shadow-sm border border-pink-100 bg-white/70">
            {tab === "home" && (
              <div className="text-center py-8">
                <h2 className="text-2xl font-bold mb-2">Bem-vinda ao Agenda Glam</h2>
                <p className="text-pink-500 mb-4">Seu espaço diário de autocuidado, estilo e pequenas conquistas.</p>
                <button className="px-6 py-2 rounded-lg bg-pink-500 text-white" onClick={() => setTab("rotinas")}>Entrar no meu espaço</button>
              </div>
            )}

            {tab === "rotinas" && (
              <div>
                <h2 className="text-xl font-semibold mb-3">Minhas metas diárias</h2>
                <ul className="space-y-3">
                  {routines.map((r) => (
                    <li key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-white/60">
                      <div>
                        <div className="font-medium">{r.title}</div>
                        <div className="text-xs text-pink-400">Recompensa: {r.reward} ❤️</div>
                      </div>
                      <button onClick={() => toggleRoutine(r.id)} disabled={r.done} className={`px-3 py-1 rounded-md ${r.done? 'bg-pink-200 text-white/70' : 'bg-pink-500 text-white'}`}>
                        {r.done ? "Concluído" : "Marcar"}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tab === "jogos" && (
              <div>
                <h2 className="text-xl font-semibold mb-3">Jogos de Cuidados & Estilo</h2>
                <p className="text-sm text-pink-500 mb-4">Alguns mini-jogos são exclusivos para membros premium.</p>
                <div className="grid grid-cols-2 gap-3">
                  <MiniGameCard title="Cuidar" subtitle="Rotina de skincare" reward={6} onWin={() => setCoins((c)=>c+6)} />
                  <MiniGameCard title="Vesti-la" subtitle="Escolha o look perfeito" reward={5} onWin={() => setCoins((c)=>c+5)} />
                  {isPremium ? (
                    <MiniGameCard title="Spa Luxo" subtitle="Exclusivo Premium" reward={15} onWin={() => setCoins((c)=>c+15)} />
                  ) : (
                    <div className="p-3 rounded-xl bg-pink-50 border text-center text-pink-400">Assine Premium para desbloquear o Spa Luxo 💎</div>
                  )}
                </div>
              </div>
            )}

            {tab === "loja" && (
              <div>
                <h2 className="text-xl font-semibold mb-3">Loja</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {shop.map((s) => (
                    <div key={s.id} className="p-3 rounded-xl bg-white/60 flex items-center justify-between">
                      <div>
                        <div className="font-medium">{s.name}</div>
                        <div className="text-xs text-pink-400">{s.price} ❤️</div>
                        <div className="text-xs text-pink-300">Tipo: {s.type}</div>
                      </div>
                      <button onClick={() => buyItem(s.id)} className="px-3 py-1 rounded-md bg-pink-500 text-white">Comprar</button>
                    </div>
                  ))}
                </div>
                {!isPremium && (
                  <div className="mt-4 text-center">
                    <button onClick={upgradeToPremium} className="px-4 py-2 rounded-lg bg-pink-500 text-white">Assinar Premium 💎</button>
                  </div>
                )}
              </div>
            )}

            {tab === "avatar" && (
              <div>
                <h2 className="text-xl font-semibold mb-3">Meu Avatar</h2>
                {!userName || isEditingName ? (
                  <div className="mb-3">
                    <p className="text-sm text-pink-500 mb-2">Escolha o nome do seu personagem:</p>
                    <input type="text" placeholder="Digite o nome" value={userName} onChange={(e)=>setUserName(e.target.value)} className="border rounded-lg p-2 w-full" />
                    <button onClick={()=>setIsEditingName(false)} className="mt-2 px-3 py-1 rounded-md bg-pink-500 text-white">Salvar nome</button>
                  </div>
                ) : (
                  <div className="mb-3 flex items-center gap-3">
                    <p className="text-pink-600 font-medium">Personagem: {userName}</p>
                    <button onClick={()=>setIsEditingName(true)} className="text-xs text-pink-400 underline">Renomear</button>
                  </div>
                )}
                <div className="flex gap-4 items-start">
                  <div className="w-40 h-56 rounded-2xl bg-white/60 flex items-center justify-center border border-pink-200">
                    <div className="text-center p-3">
                      <div className="mb-2">Avatar</div>
                      <div className="text-xs text-pink-400">Roupa: {avatar.roupa || "padrão"}</div>
                      <div className="text-xs text-pink-400">Cabelo: {avatar.cabelo || "padrão"}</div>
                      <div className="text-xs text-pink-400">Make: {avatar.make || "padrão"}</div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-pink-500 mb-2">Customize seu avatar com itens adquiridos na loja.</p>
                    <div className="flex gap-2">
                      <button onClick={() => setAvatar({ roupa: null, cabelo: null, make: null })} className="px-3 py-1 rounded-md border">Reset</button>
                      <button onClick={() => { setAvatar({ roupa: 'dress-rosa', cabelo: 'hair-cachos', make: 'make-glow' }); alert('Look aplicado!') }} className="px-3 py-1 rounded-md bg-pink-500 text-white">Aplicar look comprado</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <aside>
          <div className="p-4 rounded-2xl border bg-white/60">
            <h3 className="font-semibold">Dicas do dia</h3>
            <ul className="text-sm text-pink-500 mt-2 space-y-2">
              <li>1. Comece com um ritual de respiração.</li>
              <li>2. Beba água a cada 2 horas.</li>
              <li>3. Escolha uma peça que te faça se sentir confiante.</li>
            </ul>
          </div>
          <div className="mt-4 p-4 rounded-2xl border bg-white/60">
            <h3 className="font-semibold mb-2">Player (placeholder)</h3>
            <p className="text-xs text-pink-400">Use músicas licenciadas ou faixas royalty-free.</p>
            <button onClick={() => alert('Espaço reservado para player de música.')} className="px-3 py-1 rounded-md bg-pink-100 mt-2">Gerenciar playlist</button>
          </div>
        </aside>
      </main>
    </div>
  );
}

function TabButton({ active, onClick, label }) {
  return (
    <button onClick={onClick} className={`px-3 py-1 rounded-lg ${active ? 'bg-pink-500 text-white' : 'bg-white/60 border'}`}>
      {label}
    </button>
  );
}

function MiniGameCard({ title, subtitle, reward, onWin }) {
  return (
    <div className="p-3 rounded-xl bg-white/70 shadow-sm">
      <div className="font-medium">{title}</div>
      <div className="text-xs text-pink-400">{subtitle}</div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-sm">Recompensa: {reward} ❤️</div>
        <button onClick={() => { onWin(); alert('Parabéns! Você ganhou recompensas.'); }} className="px-3 py-1 rounded-md bg-pink-500 text-white">Jogar</button>
      </div>
    </div>
  );
}
