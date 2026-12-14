"use client";
export default function Erro({ error, retry }) {
    return (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
            <h2 className="font-semibold text-red-800">
                Não foi possível carregar os dados
            </h2>
            <p className="mt-2 text-sm text-red-700">
                Verifique se a API Django está rodando em <code>http://127.0.0.1:8000</code>
                .
            </p>
            <p className="mt-1 text-xs text-red-600">{error?.message}</p>
            <button
                onClick={() => retry()}
                className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bgred-800"
            >
                Tentar novamente
            </button>
        </div>
    );
}
