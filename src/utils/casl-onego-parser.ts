import {
  AbilityBuilder,
  AbilityTuple,
  createMongoAbility,
  MongoAbility,
  MongoQuery,
  subject,
} from "@casl/ability";

type OperatorNodeType = "and" | "or";
type OperatorSubNode = OperatorLeaf | OperatorNode;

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
type Condition = Record<string, unknown>;
type ConditionGroup = Condition[];

// Need to add support for Dynamic Variables
class ConditionBuilder {
  build(node: OperatorSubNode): ConditionGroup {
    if (node instanceof OperatorLeaf) {
      // If there is a variable here, then it should be replaced here.
      return [node.condition];
    }

    const left = this.build(node.left);
    const right = this.build(node.right);

    if (node.operator === "or") {
      // OR = union
      return [...left, ...right];
    }

    // AND = cartesian merge
    const merged: ConditionGroup = [];

    for (const l of left) {
      for (const r of right) {
        merged.push({ ...l, ...r });
      }
    }

    return merged;
  }
}

class CASLEvaluator {
  ability: MongoAbility<AbilityTuple, MongoQuery>;
  constructor(
    private action: string | string[],
    private subjectName: string,

    private root: OperatorSubNode,
  ) {
    this.action = action;
    this.subjectName = subjectName;
    this.ability = this.build();
  }

  /**
   * Builds the abilty
   */
  private build = () => {
    const conditions = this.toRawRules();
    const { can, build } = new AbilityBuilder(createMongoAbility);
    for (const condition of conditions) {
      can(this.action, this.subjectName, condition);
    }
    return build();
  };

  /**
   * Evaluates the conditions as per the context.
   */
  evaluate(action: string, context: Record<string, unknown>): boolean {
    if (!this.ability) {
      throw new Error(
        "Can't run evaulate without building the Evaluator: Please run build()",
      );
    }
    return this.ability.can(action, subject(this.subjectName, context));
  }

  /**
   * @returns Returns the conditions stored in Disjunctive Normal Form (DNF)
   */
  toRawRules = () => {
    const builder = new ConditionBuilder();
    let conditions = builder.build(this.root);
    return conditions;
  };

  /**
   * @returns The underlying policy evaluator rule structure
   */
  toRules = () => {
    return this.ability.rules;
  };
}

const a = new OperatorLeaf({ lastName: "Bose" });
const b = new OperatorLeaf({ name: "Soumyadipta" });
const c = new OperatorLeaf({ age: { $gt: 20 } });
const d = new OperatorLeaf({ email: "soumyadipta.bose@accordion.com" });
const e = new OperatorLeaf({ mobile: 9381327381 });
const f = new OperatorLeaf({ hobby: "chess" });
const g = new OperatorLeaf({ graduate: false });
const h = new OperatorLeaf({ sector: "IT" });
const i = new OperatorLeaf({ department: "Software" });

const fgAndNode = new OperatorNode("and", f, g);
const hiOrNode = new OperatorNode("or", h, i);
const bcOrNode = new OperatorNode("or", b, c);
const edAndNode = new OperatorNode("and", e, d);
const fghiOrNode = new OperatorNode("or", fgAndNode, hiOrNode);
const bcfghiOrNode = new OperatorNode("or", bcOrNode, fghiOrNode);

const abcfghiAndNode = new OperatorNode("and", a, bcfghiOrNode);

// This tree's root node must be constructed from the Database.
const root = new OperatorNode("or", abcfghiAndNode, edAndNode);

const evaluator = new CASLEvaluator(
  ["read", "update"], // All the actions on the resource
  "Notification", // The resource name
  root, // The conditions tree.
);
console.log(
  evaluator.evaluate("read", {
    lastName: "Bose",
    name: "Soumyadipta",
    age: 50,
    email: "soumyadipta.bose@accordion.com",
    mobile: 9381327381,
    hobby: "chess",
    graduate: true,
    sector: "IT",
    department: "Software",
  }),
);
