export interface Memory {
  photo: string;
  label: string;
  alt: string;
}

export const album = {
  title: 'Algumas coisas que eu gostaria que você soubesse',
  couple: 'Lucas & Evelyn',
  slideDurationMs: 10_000,
  soundtrack: {
    file: 'superpowers.wav',
    volume: 0.35,
  },
};

// A ordem da lista define a sequência. Os arquivos ficam em public/fotos/.
export const memories: readonly Memory[] = [
  {
    photo: 'foto1.jpeg',
    label: 'Com você, tudo fica mais bonito.',
    alt: 'Foto 1 do álbum',
  },
  {
    photo: 'foto2.jpeg',
    label: 'Meu lugar favorito é ao seu lado.',
    alt: 'Foto 2 do álbum',
  },
  {
    photo: 'foto3.jpeg',
    label: 'Você é meu sorriso mais fácil.',
    alt: 'Foto 3 do álbum',
  },
  {
    photo: 'foto4.jpeg',
    label: 'Meu domingo favorito tem você.',
    alt: 'Foto 4 do álbum',
  },
  {
    photo: 'foto5.jpeg',
    label: 'Eu escolheria você de novo.',
    alt: 'Foto 5 do álbum',
  },
  {
    photo: 'foto6.jpeg',
    label: 'Se for com você, eu fico mais um pouco.',
    alt: 'Foto 6 do álbum',
  },
  {
    photo: 'foto7.jpeg',
    label: 'Seu abraço é meu lugar de paz.',
    alt: 'Foto 7 do álbum',
  },
  {
    photo: 'foto8.jpeg',
    label: 'Adoro a vida que a gente inventa junto.',
    alt: 'Foto 8 do álbum',
  },
  {
    photo: 'foto9.jpeg',
    label: 'Ainda me apaixono por você nos pequenos detalhes.',
    alt: 'Foto 9 do álbum',
  },
];
