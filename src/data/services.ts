export interface Service {
  name: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    name: 'Escovinho',
    description: 'Corte baixo e uniforme, com acabamento cuidado e visual simples e elegante.',
  },
  {
    name: 'Obama',
    description: 'Corte com laterais baixas e acabamento definido, mantendo um estilo moderno e bem apresentado.',
  },
  {
    name: 'Freestyle',
    description: 'Corte personalizado com desenhos, riscos e detalhes criativos, de acordo com a preferência do cliente.',
  },
  {
    name: 'Francês',
    description: 'Corte com acabamento característico na parte frontal, linhas bem definidas e visual moderno.',
  },
  {
    name: 'Careca',
    description: 'Corte totalmente rapado ou muito rente, com acabamento uniforme e limpo.',
  },
  {
    name: 'Pank Dois Tempos',
    description: 'Corte com dois níveis de comprimento, criando contraste entre as partes do cabelo e um visual marcante.',
  },
];
