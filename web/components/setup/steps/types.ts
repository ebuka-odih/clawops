import type { Dispatch, SetStateAction } from "react";
import type { WizardData } from "@/lib/types";

export type WizardStepProps = {
  data: WizardData;
  setData: Dispatch<SetStateAction<WizardData>>;
};
