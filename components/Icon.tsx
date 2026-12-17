import {
  Wifi, Snowflake, ParkingCircle, Tv, Coffee, ConciergeBell, Headset, Shirt, CupSoda,
  Accessibility, CigaretteOff, BadgePercent, KeyRound, Sparkles, MapPin, ShieldCheck, Clock,
  type LucideIcon,
} from "lucide-react";

// Add a new icon: import it above and give it a key here.
const icons: Record<string, LucideIcon> = {
  wifi: Wifi,
  ac: Snowflake,
  parking: ParkingCircle,
  tv: Tv,
  breakfast: Coffee,
  room: ConciergeBell,
  desk: Headset,
  laundry: Shirt,
  tea: CupSoda,
  access: Accessibility,
  smokefree: CigaretteOff,
  direct: BadgePercent,
  key: KeyRound,
  clean: Sparkles,
  pin: MapPin,
  shield: ShieldCheck,
  clock: Clock,
};

export default function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const Cmp = icons[name] ?? Sparkles;
  return <Cmp size={size} aria-hidden strokeWidth={1.6} />;
}
