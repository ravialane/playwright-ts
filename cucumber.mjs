const tags = process.env.TAGS ?? '@Regression';
const parallel = Number(process.env.PARALLEL ?? 2);

export default {
  paths: ['BDD/features/**/*.feature'],

  import: [
    'BDD/step-definitions/**/*.ts',
    'BDD/support/**/*.ts'
  ],

  tags,
  parallel,

  format: ['progress']
};