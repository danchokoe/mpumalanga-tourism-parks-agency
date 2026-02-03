#!/bin/bash

# Simple deployment script using AWS Amplify
# This is the easiest and most cost-effective option for React apps

set -e

echo "🚀 Deploying with AWS Amplify (Recommended for React apps)..."

# Check if AWS CLI is configured
if ! aws sts get-caller-identity > /dev/null 2>&1; then
    echo "❌ AWS CLI is not configured. Please run 'aws configure' first."
    exit 1
fi

# Build the application
echo "📦 Building the application..."
npm run build

# Create a zip file of the build
echo "📦 Creating deployment package..."
cd dist
zip -r ../mpumalanga-tourism-app.zip .
cd ..

echo "✅ Build package created: mpumalanga-tourism-app.zip"
echo ""
echo "🌟 Next steps:"
echo "1. Go to AWS Amplify Console: https://console.aws.amazon.com/amplify/"
echo "2. Click 'Deploy without Git provider'"
echo "3. Upload the mpumalanga-tourism-app.zip file"
echo "4. Follow the deployment wizard"
echo ""
echo "💰 Cost: FREE (within free tier limits)"
echo "🚀 Deployment time: ~2-3 minutes"
echo "🌍 You'll get a custom .amplifyapp.com domain"