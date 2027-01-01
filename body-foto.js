// Regiões de cada músculo sobre img/foto-front.webp e img/foto-back.webp
// (mulher sem marcação enviada pelo Kaio, recortada em 250×650; mesmo sistema de BODY_REG).
// Desenhadas do lado esquerdo da imagem e espelhadas (mirrorSh vem de body.js).
const BODY_REG_F = {
  front: [
    ['upperback', mirrorSh('<path d="M113,100 L101,112 L79,121 Q100,119 119,117 Z"/>')],
    ['shoulders', mirrorSh('<path d="M79,120 Q59,123 53,142 Q50,158 55,171 Q66,161 72,146 Q78,132 79,120 Z"/>')],
    ['chest', mirrorSh('<path d="M121,123 L89,125 Q78,135 80,152 Q98,164 121,160 Z"/>')],
    ['biceps', mirrorSh('<path d="M53,173 Q46,196 50,226 Q58,233 66,225 Q71,200 69,175 Z"/>')],
    ['abs', '<path d="M110,204 L140,204 L140,262 Q125,273 110,262 Z"/>' + mirrorSh('<path d="M96,207 Q99,235 105,260 L110,260 L110,204 Z"/>')],
    ['quads', mirrorSh('<path d="M77,318 Q67,362 75,422 Q89,442 110,434 Q119,392 118,346 L108,322 Z"/>')],
    ['calves', mirrorSh('<ellipse cx="95" cy="520" rx="13" ry="42"/>')],
  ],
  back: [
    ['upperback', '<path d="M125,100 L160,118 L148,182 L125,216 L102,182 L90,118 Z"/>'],
    ['shoulders', mirrorSh('<path d="M79,120 Q59,123 53,142 Q50,158 55,171 Q66,161 72,146 Q78,132 79,120 Z"/>')],
    ['lats', mirrorSh('<path d="M88,150 Q84,196 102,240 L115,235 L115,196 L103,162 Z"/>')],
    ['triceps', mirrorSh('<path d="M53,173 Q46,196 50,226 Q59,234 67,225 Q72,200 70,175 Z"/>')],
    ['lowerback', '<rect x="111" y="216" width="28" height="40" rx="11"/>'],
    ['glutes', mirrorSh('<ellipse cx="100" cy="310" rx="26" ry="31"/>')],
    ['hamstrings', mirrorSh('<path d="M73,352 Q66,392 76,440 Q90,452 112,444 Q120,400 118,360 Z"/>')],
    ['calves', mirrorSh('<ellipse cx="97" cy="502" rx="15" ry="40"/>')],
  ],
};
