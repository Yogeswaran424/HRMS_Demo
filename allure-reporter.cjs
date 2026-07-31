const { exec } = require('child_process');

class AllureAutoReporter {
  constructor() {
    this.resultsDir = 'allure-results';
    this.outputDir = 'allure-report';
  }

  async onEnd(result) {
    const command = `npx allure generate ${this.resultsDir} --clean -o ${this.outputDir}`;
    console.log('\nGenerating Allure report...');

    try {
      const { stdout, stderr } = await new Promise((resolve, reject) => {
        exec(command, { cwd: process.cwd() }, (error, stdout, stderr) => {
          if (error) {
            reject(error);
          } else {
            resolve({ stdout, stderr });
          }
        });
      });

      if (stdout) {
        console.log(stdout.trim());
      }
      if (stderr) {
        console.error(stderr.trim());
      }
    } catch (error) {
      console.error(`Failed to generate Allure report: ${error.message}`);
      process.exitCode = error.code || 1;
    }
  }
}

module.exports = AllureAutoReporter;
