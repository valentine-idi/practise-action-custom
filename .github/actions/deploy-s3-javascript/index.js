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

    //Log website url
    const websiteUrl = `http://${bucketName}.s3-website-${region}.amazonaws.com`;
    core.setOutput("website-url", websiteUrl);

    core.notice(`Deployed to ${websiteUrl}`);
  } catch (err) {
    core.setFailed(err.message);
  }
}

run();
