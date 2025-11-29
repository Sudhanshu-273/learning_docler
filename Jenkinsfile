pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh "npm install"
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Start Server for sanity check') {
            steps {
                sh 'node server.js &'
                sh 'sleep 5'
                sh 'curl -f http://localhost:3000 || exit 1'
            }
        }
    }
}