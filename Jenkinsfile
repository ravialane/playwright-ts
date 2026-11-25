pipeline {
    agent any

    parameters {
        // The first item in the list is the default value
        choice(
            name: 'TEST_TAG',
            choices: ['@Web', '@API', '@Smoke', '@Regression', 'ALL'],
            description: 'Select the test tag to execute'
        )
    }

    stages {
        stage('Run Playwright Tests in Docker') {
            steps {
                script {
                    docker.image('mcr.microsoft.com/playwright:v1.64.1-noble').inside('--ipc=host -u root') {
                        sh 'rm -rf allure-results allure-report'
                        sh 'npm ci'
                        if (params.TEST_TAG == 'ALL') {
                            sh 'npx playwright test'
                        } else {
                            sh "npx playwright test --grep='${params.TEST_TAG}'"
                        }
                    }
                }
            }
        }
    }

    post {
        always {
            // Generate and attach the Allure report to the Jenkins build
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