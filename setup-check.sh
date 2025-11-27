#!/bin/bash
# Installation & Setup Verification Script

echo "================================"
echo "Multi-Model Chatbot - Setup Check"
echo "================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "  Node.js: $NODE_VERSION"
else
    echo "  ✗ Node.js not found. Please install from nodejs.org"
    exit 1
fi

# Check npm
echo ""
echo "✓ Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo "  npm: $NPM_VERSION"
else
    echo "  ✗ npm not found."
    exit 1
fi

# Check .env file
echo ""
echo "✓ Checking .env file..."
if [ -f ".env" ]; then
    if grep -q "GROQ_API_KEY" .env; then
        echo "  .env file found with GROQ_API_KEY"
    else
        echo "  ✗ .env file exists but missing GROQ_API_KEY"
        echo "  Add your key: GROQ_API_KEY=your_key_here"
    fi
else
    echo "  ✗ .env file not found"
    echo "  Create .env with: GROQ_API_KEY=your_key_here"
    exit 1
fi

# Check node_modules
echo ""
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  node_modules directory found"
else
    echo "  ✗ node_modules not found. Run: npm install"
    exit 1
fi

# Check key files
echo ""
echo "✓ Checking project files..."
REQUIRED_FILES=("server.js" "package.json" "public/index.html" "public/script.js")
for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $file"
    else
        echo "  ✗ Missing: $file"
        exit 1
    fi
done

# Check documentation
echo ""
echo "✓ Checking documentation..."
DOCS=("README.md" "QUICK_START.md" "DEPLOYMENT.md" "CONFIG.md" "FEATURES.md" "DEVELOPERS.md")
for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo "  ✓ $doc"
    else
        echo "  ✗ Missing: $doc"
    fi
done

echo ""
echo "================================"
echo "✓ Setup Complete!"
echo "================================"
echo ""
echo "Next steps:"
echo "1. Verify GROQ_API_KEY in .env"
echo "2. Run: npm start"
echo "3. Open: http://localhost:3000"
echo ""
echo "For help, see: START_HERE.md"
