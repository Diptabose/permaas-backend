import { AbilityBuilder, createMongoAbility, subject } from "@casl/ability";

/* -------------------- Types -------------------- */

type OperatorNodeType = "and" | "or";
type OperatorSubNode = OperatorLeaf | OperatorNode;

/* -------------------- Tree Nodes -------------------- */

class OperatorLeaf {
  constructor(public condition: Record<string, unknown>) {}
}

class OperatorNode {
  constructor(
    public operator: OperatorNodeType,
    public left: OperatorSubNode,
    public right: OperatorSubNode,
  ) {}
}

/* -------------------- CASL Resolver -------------------- */

interface Evaluator {
  evaluateCondition: (condition: Record<string, unknown>) => boolean;
}

interface OrEvaluator {
  evaluateOr: (conditions: Record<string, unknown>[]) => boolean;
}

interface Resolver extends Evaluator, OrEvaluator {}

class CASLConditionResolver implements Resolver {
  constructor(
    private action: string,
    private subjectName: string,
    private context: Record<string, unknown>,
  ) {}

  evaluateCondition(condition: Record<string, unknown>): boolean {
    const { can, build } = new AbilityBuilder(createMongoAbility);

    can(this.action, this.subjectName, condition);

    const ability = build();

    return ability.can(this.action, subject(this.subjectName, this.context));
  }

  evaluateOr(conditions: Record<string, unknown>[]): boolean {
    const { can, build } = new AbilityBuilder(createMongoAbility);

    for (const condition of conditions) {
      can(this.action, this.subjectName, condition);
    }

    const ability = build();

    return ability.can(this.action, subject(this.subjectName, this.context));
  }
}

/* -------------------- Tree Evaluator -------------------- */

class OperatorTreeEvaluator {
  constructor(private resolver: CASLConditionResolver) {}

  evaluate(node: OperatorSubNode): boolean {
    // Leaf → direct CASL evaluation
    if (node instanceof OperatorLeaf) {
      return this.resolver.evaluateCondition(node.condition);
    }

    // Short-circuit evaluation
    if (node.operator === "and") {
      const leftResult = this.evaluate(node.left);
      if (!leftResult) return false;

      return this.evaluate(node.right);
    }

    if (node.operator === "or") {
      // CASL OR optimization: only when both sides are leaves
      if (
        node.left instanceof OperatorLeaf &&
        node.right instanceof OperatorLeaf
      ) {
        return this.resolver.evaluateOr([
          node.left.condition,
          node.right.condition,
        ]);
      }

      const leftResult = this.evaluate(node.left);
      if (leftResult) return true;

      return this.evaluate(node.right);
    }

    return false;
  }
}

/* -------------------- Usage -------------------- */

const a = new OperatorLeaf({ lastName: "Bose" });
const b = new OperatorLeaf({ name: "Soumyadipta" });
const c = new OperatorLeaf({ age: { $gt: 20 } });
const d = new OperatorLeaf({ email: "soumyadipta.bose@accordion.com" });
const e = new OperatorLeaf({ mobile: 9381327381 });

const orOneNode = new OperatorNode("or", b, c);
const andOneNode = new OperatorNode("and", a, orOneNode);
const andTwoNode = new OperatorNode("and", e, d);

const root = new OperatorNode("or", andOneNode, andTwoNode);

const evaluator = new OperatorTreeEvaluator(
  new CASLConditionResolver("read", "Notification", {
    lastName: "Bose",
    name: "Soumyadipta",
    age: 50,
    email: "soumyadipta.bose@accordion.com",
    mobile: 9381327381,
  }),
);

console.log(evaluator.evaluate(root)); // ✅ true
