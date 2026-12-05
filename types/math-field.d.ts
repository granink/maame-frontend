// Le composant MathLive <math-field> (rendu des formules, components/chat/MathNode.tsx) est un élément web : on le
// déclare pour le typage JSX. Dans Classinus, cette déclaration vivait dans components/chat/EditeurFormule.tsx.
import type { DetailedHTMLProps, HTMLAttributes } from "react";
import type { MathfieldElement } from "mathlive";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "math-field": DetailedHTMLProps<HTMLAttributes<MathfieldElement>, MathfieldElement> & {
        value?: string;
        "read-only"?: boolean;
        "math-virtual-keyboard-policy"?: string;
      };
    }
  }
}
