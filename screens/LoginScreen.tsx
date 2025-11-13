import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

const AnimatedBackground: React.FC = () => (
    <>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute w-96 h-96 bg-blue-400 rounded-full -top-20 -left-20 opacity-30 animate-pulse-slow"></div>
        <div className="absolute w-72 h-72 bg-accent rounded-full bottom-[-10%] right-[-10%] opacity-40 animate-pulse-medium"></div>
        <div className="absolute w-48 h-48 bg-blue-300 rounded-full bottom-[20%] left-[10%] opacity-20 animate-pulse-fast"></div>
      </div>
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.4; }
        }
        @keyframes pulse-medium {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.05); opacity: 0.5; }
        }
        @keyframes pulse-fast {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(1.15); opacity: 0.3; }
        }
        .animate-pulse-slow { animation: pulse-slow 8s infinite ease-in-out; }
        .animate-pulse-medium { animation: pulse-medium 6s infinite ease-in-out; }
        .animate-pulse-fast { animation: pulse-fast 5s infinite ease-in-out; }
      `}</style>
    </>
);


const InputField: React.FC<{id: string, type: string, placeholder: string}> = ({id, type, placeholder}) => (
    <div>
        <label htmlFor={id} className="sr-only">{placeholder}</label>
        <input
            id={id}
            name={id}
            type={type}
            required
            className="w-full px-4 py-3 text-gray-800 bg-white/80 border border-gray-300/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent backdrop-blur-sm transition-all"
            placeholder={placeholder}
        />
    </div>
);

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [feedback, setFeedback] = useState('');

  const handleAuthAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoginView) {
        setFeedback('Credenciais inválidas. Por favor, tente novamente.');
        setTimeout(() => setFeedback(''), 3000);
        if (feedback) {
            onLogin();
        }
    } else {
        setFeedback('Conta criada com sucesso! Redirecionando...');
        setTimeout(() => {
            onLogin();
        }, 1500);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-primary to-blue-800 font-sans overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 w-full max-w-md p-8 m-4 space-y-8 bg-white/20 rounded-2xl shadow-2xl backdrop-blur-lg border border-white/20">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-white">Nylus 1.0</h1>
          <p className="mt-2 text-white/80">Seu mestre de finanças e rotina.</p>
        </div>

        {feedback && (
          <div className={`p-3 text-center text-white rounded-lg ${isLoginView && feedback.includes('inválidas') ? 'bg-red-500/80' : 'bg-green-500/80'}`}>
            {feedback}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleAuthAction}>
          {isLoginView ? (
            <>
              <InputField id="email" type="email" placeholder="Email" />
              <InputField id="password" type="password" placeholder="Senha" />
              <div className="flex items-center justify-between">
                <a href="#" onClick={(e) => {e.preventDefault(); alert("Simulação: E-mail de recuperação de senha enviado!")}} className="text-sm font-medium text-white/90 hover:underline">
                  Esqueceu a senha?
                </a>
              </div>
            </>
          ) : (
            <>
              <InputField id="name" type="text" placeholder="Nome Completo" />
              <InputField id="reg-email" type="email" placeholder="Email" />
              <InputField id="reg-password" type="password" placeholder="Senha" />
              <InputField id="confirm-password" type="password" placeholder="Confirmar Senha" />
            </>
          )}

          <div>
            <button
              type="submit"
              className="w-full px-4 py-3 font-bold text-white transition-all duration-300 rounded-lg bg-accent hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transform hover:scale-105 shadow-lg"
            >
              {isLoginView ? 'Entrar' : 'Criar Conta'}
            </button>
          </div>
        </form>

        <p className="text-center text-white/80">
          {isLoginView ? 'Não tem uma conta?' : 'Já tem uma conta?'}
          <button onClick={() => {setIsLoginView(!isLoginView); setFeedback('')}} className="ml-2 font-bold text-white hover:underline">
            {isLoginView ? 'Registre-se' : 'Faça login'}
          </button>
        </p>
      </div>
    </div>
  );
};