import { verificarAcesso } from '@/lib/auth';

export default async function DiretorPage() {
    await verificarAcesso(['diretor']);
    return <h1>Área do Diretor</h1>;
}