export default [
  {
    ignores: ["node_modules/**"],
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
    },
  },
  {
    files: ["src/js/**/*.js"],
    plugins: {
      local: {
        rules: {
          "require-module-export": {
            meta: {
              type: "suggestion",
              docs: {
                description: "Warn when a source file does not export anything",
              },
              schema: [],
            },
            create(context) {
              let hasExport = false;

              return {
                ExportNamedDeclaration() {
                  hasExport = true;
                },
                ExportDefaultDeclaration() {
                  hasExport = true;
                },
                "Program:exit"(node) {
                  if (!hasExport) {
                    context.report({
                      node,
                      message:
                        "This file should export at least one value using ES module export syntax.",
                    });
                  }
                },
              };
            },
          },
        },
      },
    },
    rules: {
      "local/require-module-export": "warn",
    },
  },
];
