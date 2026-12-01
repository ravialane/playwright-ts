const selectedTag = process.env.TAG; 

const config = {
  paths: ['BDD/features/**/*.feature'],

  import: [
    'BDD/step-definitions/**/*.ts',
    'BDD/support/**/*.ts'
  ],
  parallel: Number(process.env.PARALLEL ?? 2),
  
  format: [
    'progress',
    'allure-cucumberjs/reporter'
  ],

  formatOptions: {
    resultsDir: 'allure-results'
  },
};

if (selectedTag && selectedTag !== 'ALL') {
    config.tags = selectedTag;
}

export default config;