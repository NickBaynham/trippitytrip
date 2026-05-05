#!/bin/bash

# ==============================================================================
# AWS Amplify Setup Script for TrippityTrip
# 
# This script provisions an AWS Amplify Hosting environment for the Next.js app
# and attaches the custom domain 'trippitytrip.com'.
#
# PREREQUISITES:
# 1. AWS CLI installed and configured (`aws configure`).
# 2. The project must be pushed to a Git repository (GitHub/GitLab/Bitbucket)
#    because Amplify Hosting for Next.js (SSR) requires a connected repository.
# 3. A GitHub Personal Access Token (if using GitHub).
# 4. Route53 or external DNS configured for trippitytrip.com.
# ==============================================================================

set -e

# --- Configuration ---
APP_NAME="trippitytrip"
DOMAIN_NAME="trippitytrip.com"
BRANCH_NAME="main"
REGION="us-east-1" # Change to your preferred AWS region

# Replace these with your actual repository URL and OAuth token
REPOSITORY_URL="https://github.com/yourusername/trippitytrip"
OAUTH_TOKEN="your_github_personal_access_token_here"

# 1. Ensure configuration is updated
if [[ "$REPOSITORY_URL" == *"yourusername"* || "$OAUTH_TOKEN" == *"your_github"* ]]; then
  echo "❌ ERROR: Please update REPOSITORY_URL and OAUTH_TOKEN in this script before running."
  exit 1
fi

echo "🚀 Starting AWS Amplify setup for $APP_NAME..."

# 2. Create the Amplify App
# We use WEB_COMPUTE platform for Next.js App Router (SSR) support.
echo "📦 Creating Amplify App..."
CREATE_APP_RES=$(aws amplify create-app \
  --name "$APP_NAME" \
  --repository "$REPOSITORY_URL" \
  --oauth-token "$OAUTH_TOKEN" \
  --platform WEB_COMPUTE \
  --region "$REGION" \
  --environment-variables NEXT_PUBLIC_APP_URL="https://www.$DOMAIN_NAME" \
  --build-spec '{
    "version": 1,
    "frontend": {
      "phases": {
        "preBuild": {
          "commands": [
            "npm ci"
          ]
        },
        "build": {
          "commands": [
            "npm run build"
          ]
        }
      },
      "artifacts": {
        "baseDirectory": ".next",
        "files": [
          "**/*"
        ]
      },
      "cache": {
        "paths": [
          "node_modules/**/*"
        ]
      }
    }
  }' \
  --output json)

APP_ID=$(echo $CREATE_APP_RES | grep -o '"appId": "[^"]*' | grep -o '[^"]*$')

if [ -z "$APP_ID" ]; then
  echo "❌ Failed to create Amplify app."
  exit 1
fi

echo "✅ App created successfully! App ID: $APP_ID"

# 3. Create the Main Branch
echo "🌿 Connecting branch '$BRANCH_NAME'..."
aws amplify create-branch \
  --app-id "$APP_ID" \
  --branch-name "$BRANCH_NAME" \
  --region "$REGION" \
  --enable-auto-build

echo "✅ Branch connected."

# 4. Attach the Custom Domain
# This attaches both trippitytrip.com and www.trippitytrip.com to the main branch
echo "🌐 Attaching custom domain '$DOMAIN_NAME'..."
aws amplify create-domain-association \
  --app-id "$APP_ID" \
  --domain-name "$DOMAIN_NAME" \
  --sub-domain-settings "prefix=,branchName=$BRANCH_NAME" "prefix=www,branchName=$BRANCH_NAME" \
  --region "$REGION"

echo "✅ Custom domain associated."

# 5. Start the first job (deployment)
echo "🚀 Starting initial deployment..."
aws amplify start-job \
  --app-id "$APP_ID" \
  --branch-name "$BRANCH_NAME" \
  --job-type RELEASE \
  --region "$REGION"

echo ""
echo "🎉 Setup Complete!"
echo "----------------------------------------------------"
echo "Amplify App ID: $APP_ID"
echo "Region: $REGION"
echo ""
echo "NEXT STEPS:"
echo "1. Log into the AWS Console and navigate to AWS Amplify to watch the build."
echo "2. Check the Domain Management tab in Amplify to retrieve the CNAME records."
echo "3. Update your DNS provider (Route 53, GoDaddy, etc.) with the provided CNAMEs to verify the domain and issue the SSL certificate."
echo "----------------------------------------------------"
