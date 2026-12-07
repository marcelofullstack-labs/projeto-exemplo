// EXEMPLO FICTICIO para testar os alertas do Gestor Git
const apiKey = "chave-de-teste-ficticia-123";
export function pagar(valor) { return fetch("/api/pagar", { method: "POST", body: JSON.stringify({ valor, apiKey }) }); }
