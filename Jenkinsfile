pipeline {
    agent any

    parameters {
        choice(
            name: 'TEST_TAG',
            choices: ['@Web', '@Smoke', '@Regression', 'ALL'],
            description: 'Select the test tag to execute'
        )
    }

    stages {
        stage('Run Playwright Tests in Docker') {
            steps {
                script {
                    def testCmd = (params.TEST_TAG == 'ALL')
                        ? 'npx playwright test'
                        : "npx playwright test --grep='${params.TEST_TAG}'"

                    sh """
                        rm -rf allure-results allure-report
                        docker run --rm --ipc=host -u root \
                          -v "\${WORKSPACE}:/work" -w /work \
                          ://microsoft.com \
                          bash -c "npm ci && ${testCmd}"
                    """
                }
            }
        }
    }

    post {
        always {
            allure([
                includeProperties: false,
                jdk: '',
                properties: [],
                reportBuildPolicy: 'ALWAYS',
                results: [[path: 'allure-results']]
            ])
        }
    }
}
