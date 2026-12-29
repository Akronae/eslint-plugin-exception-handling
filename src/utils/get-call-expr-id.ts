import { TSESTree } from "@typescript-eslint/utils";
import {
  isIdentifier,
  isMemberExpression,
  isPrivateIdentifier,
} from "@/src/utils/ast-guards";

export function getCallExprId(called: TSESTree.CallExpression) {
  if (isIdentifier(called.callee)) {
    return called.callee;
  } else if (isMemberExpression(called.callee)) {
    if (
      isIdentifier(called.callee.property) ||
      isPrivateIdentifier(called.callee.property)
    ) {
      return called.callee.property;
    }
    // Computed properties that are not identifiers (e.g. `handlers[0]()`)
    // have no name to look up, so the call is skipped.
    return undefined;
  }
}
