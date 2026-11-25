pipeline {
    agent {
        docker {
            // Match the tag version to your @playwright/test version in package.json
            image 'mcr.microsoft.com/playwright:v1.64.1-noble'
            // --ipc=host prevents Chromium from crashing due to limited /dev/shm memory in Docker
            // -u root prevents macOS UID 501 mismatch errors inside the Linux container
            args '--ipc=host -u root'
        }
    }

    parameters {
        // The first item in the list is the default value
        choice(
            name: 'TEST_TAG',
            choices: ['@Web', '@API', '@Smoke', '@Regression', 'ALL'],
            description: 'Select the test tag to execute'
        )
    }

    stages {
        stage('Clean & Install Dependencies') {
            steps {
                sh 'rm -rf allure-results allure-report'
                sh 'npm ci'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                script {
                    if (params.TEST_TAG == 'ALL') {
                        sh 'npx playwright test'
                    } else {
                        sh "npx playwright test --grep='${params.TEST_TAG}'"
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