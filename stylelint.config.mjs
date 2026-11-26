/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  ignoreFiles: ['.output/**', '.nuxt/**', 'node_modules/**', 'dist/**'],
}
