module.exports = {
  default: {
    strict: true,
    paths: ['tests/features/**/*.feature'],
    requireModule: ['tsx/cjs'],
    require: ['tests/features/steps/**/*.ts'],
    parallel: 3,
    format: [
      'progress',
      'html:playwright-report/cucumber-report.html',
      'allure-cucumberjs/reporter'
    ]
  },
};
