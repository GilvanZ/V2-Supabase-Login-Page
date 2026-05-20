interface loginProps{
    onClick: () => void
}

export default function LoginForm({onClick}:loginProps) {
  return (
    <div className="fade-in backdrop-blur-xl bg-white/8 border border-white/15 rounded-2xl p-9 w-80 shadow-2xl">
      <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-2">Bem-vindo de volta</p>
      <p className="text-2xl font-semibold text-white/95 mb-7">Entrar</p>

      <input className="w-full bg-white/7 border border-white/12 rounded-xl px-4 py-3 text-white/90 text-sm placeholder:text-white/30 outline-none mb-3" placeholder="Email" type="email" />
      <input className="w-full bg-white/7 border border-white/12 rounded-xl px-4 py-3 text-white/90 text-sm placeholder:text-white/30 outline-none mb-3" placeholder="Senha" type="password" />

      {/* aqui vai aparecer o erro quando a gente conectar a lógica */}
      {/* {error && <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2 mb-2">{error}</p>} */}

      <button className="w-full mt-1 py-3 bg-white/15 border border-white/25 rounded-xl text-white text-sm font-medium tracking-wide hover:bg-white/22 transition-colors cursor-pointer">
        Entrar
      </button>
      <p className="text-sm pt-5">
        Does not have an accont? <button 
        onClick={onClick}
        className="hover:text-blue-700 cursor-pointer">Sign Up!</button>
      </p>
      
    </div>
  )
}