import { Stethoscope, Baby, HeartPulse, Sparkles, Flower2, Smile, Eye, Bone } from "lucide-react";

const iconos = { Stethoscope, Baby, HeartPulse, Sparkles, Flower2, Smile, Eye, Bone };

function EspIcono({ nombre, size = 22 }) {
  const Icono = iconos[nombre] || Stethoscope;
  return <Icono size={size} />;
}

export default EspIcono;
