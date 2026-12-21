import partner1 from "../images/partner-1.jpg";
import partner2 from "../images/partner-2.jpg";
import staff1 from "../images/staff-1.jpg";
import staff2 from "../images/staff-2.jpg";

export const portraits = { "partner-1": partner1, "partner-2": partner2, "staff-1": staff1, "staff-2": staff2 } as const;
export type PortraitId = keyof typeof portraits;
