import * as core from "@actions/core";
import * as github from "@actions/github";
import * as exec from "@actions/exec";

function run() {
  try {
    // Get the input parameters
    const bucketName = core.getInput("bucket", { required: true });
    const region = core.getInput("region", { required: true });
    const source = core.getInput("source", { required: true });

    // Upload files to S3 using the AWS CLI
    exec.exec(`aws s3 sync ${source} s3://${bucketName} --region ${region}`);

    core.notice("Deploying to S3...");
  } catch (err) {
    core.setFailed(err.message);
  }
}

run();
