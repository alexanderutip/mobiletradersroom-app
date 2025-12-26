import { ESLintUtils } from '@typescript-eslint/utils';
import * as ts from 'typescript';

const creatRule = ESLintUtils.RuleCreator(
    name => `https://example.com/rule/${name}`
);

export const rule = creatRule({
    name: 'no-non-boolean-in-jsx-logical-expressions',
    defaultOptions: [],
    meta: {
        docs: {
            description: 'Only allows Boolean values in logical expressions with &&.'
        },
        type: 'problem',
        messages: {
            nonBoolean: 'Only boolean values are allowed in logical expressions.'
        },
        fixable: 'code',
        schema: []
    },
    create(context) {
        const service = ESLintUtils.getParserServices(context);

        if (!service) {
            return {};
        }

        const checker = service.program.getTypeChecker();
        const isBooleanType = (type) => {
            const booleanFlags = ts.TypeFlags.Boolean | ts.TypeFlags.BooleanLiteral | ts.TypeFlags.BooleanLike;

            if (type.flags & booleanFlags) {
                return true;
            }

            if ((type.flags & ts.TypeFlags.Union) !== 0) {
                const unionTypes = type.types || [];

                return unionTypes.every(isBooleanType);
            }

            return false;
        };

        const checkNode = (node) => {
            const tsNode = service.esTreeNodeToTSNodeMap.get(node);

            if (!tsNode) {
                return;
            }

            const type = checker.getTypeAtLocation(tsNode);

            if (!isBooleanType(type)) {
                context.report({
                    node,
                    messageId: 'nonBoolean'
                });
            }
        };

        return {
            LogicalExpression({ operator, left, right, parent }) {
                if (operator === '&&'
                    && (right.type === 'JSXElement' || right.type === 'JSXFragment' || right.type === 'CallExpression')
                    && parent?.type === 'JSXExpressionContainer'
                ) {
                    checkNode(left);
                }
            }
        };
    }
});
