import groovy.json.JsonOutput
import hudson.tasks.junit.CaseResult
import hudson.tasks.test.AbstractTestResultAction

def slackNotificationChannel = 'invdb'
def changeLog = ""
def testSummary = ""

def notifySlack(text, channel, attachments) {
	def slackURL = 'https://hooks.slack.com/services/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'
	def jenkinsIcon = 'https://egret.saic.com/etc/jenkins-ci_36.png'
	def payload = JsonOutput.toJson([text       : text,
									 channel    : channel,
									 username   : 'jenkins',
									 icon_url   : jenkinsIcon,
									 attachments: attachments
	])
	// sh "curl -kX POST --data-urlencode \'payload=${payload}\' ${slackURL}"
}

@NonCPS
def getChangesSinceLastSuccessfulBuild() {
	def commits = []
	def build = currentBuild
	while (build != null && build.result != 'SUCCESS') {
		build.changeSets.collect { changeSet ->
			(changeSet.items.collect { item ->
				// item.author is always returning committer so just return commit hash to get author another way
				// log += "- ${item.msg} [${item.author}]\n"
				commits << item.commitId
			})
		}
		build = build.previousBuild
	}
	return commits
}

@NonCPS
def getTestSummary = { ->
	def testResults = currentBuild.rawBuild.getAction(AbstractTestResultAction.class)
	def summary = ''
	if (testResults != null) {
		total = testResults.totalCount
		failed = testResults.failCount
		def failedTestMessage = ''
		if (failed > 0) {
			def failedTests = testResults.getFailedTests()
			for (CaseResult failedTest : failedTests) {
				failedTestMessage += "${failedTest.getSimpleName()}.${failedTest.getDisplayName()}\n"
			}
			currentBuild.result = 'UNSTABLE'
		}
		skipped = testResults.skipCount
		summary = 'Passed: ' + (total - failed - skipped)
		summary = summary + (', Failed: ' + failed)
		summary = summary + (', Skipped: ' + skipped)
		if (failed > 0) {
			summary = summary + "\n*${failed} Failed Test" + (failed == 1 ? '' : 's') + ":*\n" + failedTestMessage
		}
	} else {
		summary = 'No tests found.'
	}
	return summary
}

def populateGlobalVariables = {
	hashes = getChangesSinceLastSuccessfulBuild()
	for (String hash : hashes) {
		log = sh(
				script: "git --no-pager show -s --pretty='format: - %s [%an]%n' ${hash}",
				returnStdout: true
		)
		changeLog += log.replaceAll("['\"]", "")
	}
	if (changeLog == '') {
		changeLog = 'No changes.\n'
	}
}

node("ghg-test-r8") {
	try {
		stage('checkout') {
			git poll: true,
					url: 'https://ghg-gitlab-r8.corp.saic.com/gitlab/inventory/invdb-ui.git',
					credentialsId: 'gitlab-checkout',
					branch: 'develop'
		}
		stage('minify') {
			//sh 'sed -i \'s|http://localhost:8080|https://ghg-test.saic.com|g\' .env'
			sh 'npm clean-install'
			sh 'rm -rf dist'
			sh 'npm run build'
		} 
		stage('docker-build-deploy') {
			// try {
			//	sh 'aws ecr get-login-password | docker login --username AWS --password-stdin 015137877991.dkr.ecr.us-east-1.amazonaws.com'
			// } catch (e) {
			// }
			sh 'docker build -t 015137877991.dkr.ecr.us-east-1.amazonaws.com/invdb-ui:${BUILD_NUMBER} .'
			// sh 'docker tag 015137877991.dkr.ecr.us-east-1.amazonaws.com/invdb-ui:${BUILD_NUMBER} 015137877991.dkr.ecr.us-east-1.amazonaws.com/invdb-ui:latest'
			// sh 'docker push 015137877991.dkr.ecr.us-east-1.amazonaws.com/invdb-ui:${BUILD_NUMBER}'
			// sh 'docker push 015137877991.dkr.ecr.us-east-1.amazonaws.com/invdb-ui:latest'}
			// sh 'docker stop invdb-ui'
			// sh 'docker rm invdb-ui'
			// sh 'docker run -itd -p 6680:80 --name invdb-ui 015137877991.dkr.ecr.us-east-1.amazonaws.com/invdb-ui:${BUILD_NUMBER}'
			// sh 'BUILD_NUMBER=${BUILD_NUMBER} docker stack deploy --with-registry-auth -c docker-compose.yml --prune invdb-ui'
		}
		stage('notify') {
			def buildColor = currentBuild.result == 'SUCCESS' ? 'good' : 'warning'
			def buildStatus = currentBuild.result == 'SUCCESS' ? 'Success' : 'Unstable'
			def icon = currentBuild.result == 'SUCCESS' ? ':+1:' : ':confounded:'
			notifySlack("", slackNotificationChannel, [
					[
							title: "${icon} invdb UI to TEST (${env.JOB_NAME}) - #${env.BUILD_NUMBER} ${buildStatus}",
							color: "${buildColor}",
							text : "*Changes:*\n${changeLog}"
							// text: "*Changes:*\n${changeLog}",
							// 'mrkdwn_in': ['fields'],
							// fields: [
							//    [
							//        title: 'Test Status:',
							//        value: "${testSummary}",
							//        short: true
							//    ]
							//]
					]
			])
		}
	} catch (e) {
		echo e.message
		cause = sh(
				script: '''
					curl -ksX GET https://ghg-jenkins/jenkins/job/invdb-ui-pipeline/lastBuild/consoleText 2> /dev/null | grep -F [ERROR]
				''',
				returnStdout: true
		)
		if (cause == '') {
			cause = e.message
		}
		changeLog = getChangesSinceLastSuccessfulBuild()
		emailext(
				subject: "Jenkins build failed: 'invdb UI (${env.JOB_NAME}) - #${env.BUILD_NUMBER}'",
				body: "Jenkins build failed:\n${cause}\n${env.BUILD_URL}",
				to: 'vinegasc@saic.com',
				from: 'jenkins@saic.com'
		)
		currentBuild.result = 'FAILURE'
	}
}
