import tailwindcss from '@tailwindcss/postcss';

const ensureDeclarationSource = () => ({
  postcssPlugin: 'ensure-declaration-source',
  OnceExit(root) {
    if (!root.source?.input?.file) return;
    root.walkDecls((decl) => {
      if (!decl.source?.input?.file) {
        decl.source = root.source;
      }
    });
  },
});

export default {
  plugins: [tailwindcss(), ensureDeclarationSource()],
};
