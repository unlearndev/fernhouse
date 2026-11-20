// Reports toLocaleDateString(). When it's called with no arguments, the fix
// rewrites date.toLocaleDateString() to formatDate(date) and adds the import.
// Calls with arguments are left for a person, because formatDate might need a new option.
export const useFormatDate = {
  meta: {
    type: "suggestion",
    fixable: "code",
    messages: {
      useFormatDate:
        "Use formatDate(date) from '@/utils/date' instead of toLocaleDateString(). If it can't show the date the way you need, add an option to formatDate.",
    },
  },
  create(context) {
    const sourceCode = context.sourceCode;

    return {
      CallExpression(node) {
        const callee = node.callee;
        if (callee.type !== "MemberExpression" || callee.computed || callee.property.name !== "toLocaleDateString") return;

        const canFix = node.arguments.length === 0 && !callee.optional;
        context.report({
          node,
          messageId: "useFormatDate",
          fix: canFix
            ? function* (fixer) {
                yield fixer.replaceText(node, `formatDate(${sourceCode.getText(callee.object)})`);
                const imported = sourceCode.ast.body.some(
                  (statement) => statement.type === "ImportDeclaration" && statement.source.value === "@/utils/date",
                );
                if (!imported) yield fixer.insertTextBefore(sourceCode.ast.body[0], 'import { formatDate } from "@/utils/date";\n');
              }
            : null,
        });
      },
    };
  },
};
