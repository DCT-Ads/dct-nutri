export const MOODS = ['bloat', 'anxious', 'focus', 'hormone'];

export const RECOMMENDED = {
  bloat: 'gut',
  anxious: 'sleep',
  focus: 'hormone',
  hormone: 'hormone',
};

export const PROTOCOLS = [
  { id: 'gut', days: 7, tasks: ['shot', 'water', 'avoid'] },
  { id: 'hormone', days: 21, tasks: ['move', 'protein', 'breath'] },
  { id: 'sleep', days: 14, tasks: ['screens', 'tea', 'dark'] },
];

export const FUNCTIONAL = [
  { id: 'shot', tags: ['anti', 'free'], minutes: 5, image: '/wellness/shot.jpg' },
  { id: 'marmita', tags: ['meal', 'anti', 'free'], minutes: 25, image: '/wellness/marmita.jpg' },
  { id: 'cha', tags: ['tea', 'sleep', 'free'], minutes: 8, image: '/wellness/cha.jpg' },
  { id: 'cidreira', tags: ['tea', 'sleep', 'free'], minutes: 8, image: '/wellness/cidreira.jpg' },
  { id: 'passiflora', tags: ['tea', 'sleep', 'free'], minutes: 8, image: '/wellness/passiflora.jpg' },
  { id: 'valeriana', tags: ['tea', 'sleep', 'free'], minutes: 10, image: '/wellness/valeriana.jpg' },
  { id: 'saojoao', tags: ['tea', 'sleep', 'free'], minutes: 5, image: '/wellness/saojoao.jpg' },
  { id: 'alface', tags: ['tea', 'sleep', 'free'], minutes: 5, image: '/wellness/alface.jpg' },
  { id: 'lavanda', tags: ['tea', 'sleep', 'free'], minutes: 10, image: '/wellness/lavanda.jpg' },
  { id: 'tilia', tags: ['tea', 'sleep', 'free'], minutes: 8, image: '/wellness/tilia.jpg' },
  { id: 'kava', tags: ['tea', 'sleep', 'free'], minutes: 15, image: '/wellness/kava.jpg' },
  { id: 'mulungu', tags: ['tea', 'sleep', 'free'], minutes: 15, image: '/wellness/mulungu.jpg' },
  { id: 'lucialima', tags: ['tea', 'sleep', 'free'], minutes: 10, image: '/wellness/lucialima.jpg' },
  { id: 'curcuma', tags: ['tea', 'sleep', 'free'], minutes: 12, image: '/wellness/curcuma.jpg' },
  { id: 'louro', tags: ['tea', 'sleep', 'free'], minutes: 10, image: '/wellness/louro.jpg' },
  { id: 'arruda', tags: ['tea', 'sleep', 'free'], minutes: 8, image: '/wellness/arruda.jpg' },
  { id: 'hortela', tags: ['tea', 'sleep', 'free'], minutes: 8, image: '/wellness/hortela.jpg' },
  { id: 'aveia', tags: ['meal', 'free'], minutes: 10, image: '/wellness/aveia.jpg' },
  { id: 'salmao', tags: ['meal', 'anti', 'free'], minutes: 20, image: '/wellness/salmao.jpg' },
  { id: 'leite', tags: ['sleep', 'free'], minutes: 10, image: '/wellness/leite.jpg' },
];

export const FILTERS = ['all', 'tea', 'meal', 'anti', 'free', 'sleep'];

const sleepEs = [
  { at: 0, text: 'Acuéstate y suelta los hombros. Este rato es tuyo.' },
  { at: 50, text: 'Inhala por la nariz contando hasta cuatro.' },
  { at: 100, text: 'Suelta por la boca, despacio, como si apagaras una vela.' },
  { at: 160, text: 'El cuerpo puede pesar en la cama. Eso está bien.' },
  { at: 220, text: 'Si llega un pensamiento, déjalo pasar sin seguirlo.' },
  { at: 270, text: 'Estás a salvo. Puedes descansar.' },
];

const sleepPt = [
  { at: 0, text: 'Deite e solte os ombros. Este momento é seu.' },
  { at: 50, text: 'Inspire pelo nariz, contando até quatro.' },
  { at: 100, text: 'Solte pela boca, devagar, como se apagasse uma vela.' },
  { at: 160, text: 'O corpo pode pesar na cama. Isso é bem-vindo.' },
  { at: 220, text: 'Se um pensamento chegar, deixe passar sem seguir.' },
  { at: 270, text: 'Você está segura. Pode descansar.' },
];

const sleepEn = [
  { at: 0, text: 'Lie down and drop your shoulders. This moment is yours.' },
  { at: 50, text: 'Breathe in through the nose, counting to four.' },
  { at: 100, text: 'Breathe out through the mouth, slow, like cooling a candle.' },
  { at: 160, text: 'Your body can feel heavy on the bed. That is welcome.' },
  { at: 220, text: 'If a thought arrives, let it pass without chasing it.' },
  { at: 270, text: 'You are safe. You can rest.' },
];

const calmEs = [
  { at: 0, text: 'Pon una mano en el pecho. No tienes que resolver nada ahora.' },
  { at: 50, text: 'Inhala 4, sostén 7, suelta 8. La campana marca el inicio y la salida.' },
  { at: 110, text: 'Nota los pies en el suelo, aunque estés sentada.' },
  { at: 170, text: 'La ansiedad es una ola. Tú eres más ancha que ella.' },
  { at: 230, text: 'Afloja la mandíbula. Otra vez, sin prisa.' },
  { at: 270, text: 'Quédate con esta respiración un momento más.' },
];

const calmPt = [
  { at: 0, text: 'Coloque uma mão no peito. Você não precisa resolver nada agora.' },
  { at: 50, text: 'Inspire 4, segure 7, solte 8. O sino marca o começo e a saída.' },
  { at: 110, text: 'Sinta os pés no chão, mesmo sentada.' },
  { at: 170, text: 'A ansiedade é uma onda. Você é mais larga que ela.' },
  { at: 230, text: 'Solte o maxilar. De novo, sem pressa.' },
  { at: 270, text: 'Fique com esta respiração mais um instante.' },
];

const calmEn = [
  { at: 0, text: 'Put a hand on your chest. You do not have to solve anything now.' },
  { at: 50, text: 'Breathe in for 4, hold for 7, out for 8. The bell marks the start and the release.' },
  { at: 110, text: 'Feel your feet on the floor, even if you are sitting.' },
  { at: 170, text: 'Anxiety is a wave. You are wider than it.' },
  { at: 230, text: 'Unclench your jaw. Again, without rushing.' },
  { at: 270, text: 'Stay with this breath for one more moment.' },
];

export const GUIDES = [
  { id: 'sleep', minutes: 5, cues: { es: sleepEs, pt: sleepPt, en: sleepEn } },
  { id: 'calm', minutes: 5, cues: { es: calmEs, pt: calmPt, en: calmEn } },
];

export const NIGHT = ['screens', 'tea', 'dark'];
